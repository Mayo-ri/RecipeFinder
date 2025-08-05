import React, { useState, useEffect } from 'react';
import './App.css';
import NavBar from './Components/NavBar';
import Recipes from './Components/Recipes';
import CookLater from './Components/cooklater';
import Banner from './Components/Banner';
import ChatIcon from './Components/chatIcon';
import { BrowserRouter, Routes, Route } from "react-router"; 
import FeedBack from './Components/FeedBack';
import AboutUsSection from './Components/AboutUsSection';
import Signup from './Components/signup';
import Login from './Components/Login';
import { doc, updateDoc, arrayUnion, arrayRemove, getDoc ,setDoc} from "firebase/firestore";
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import db from "./firebase";
import FeedbackCarousel from './Components/FeedbackCarousel';
import RecipeMore from './Components/RecipesMore';

function App() {
  // const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [watchList, setWatchList] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
    setUser(currentUser);
    if (!currentUser) {
      setWatchList([]);
      return;
    }

    try {
      const userRef = doc(db, "users", currentUser.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const data = userSnap.data();
        const idList = data?.cookLater || [];

        // Now fetch full recipe objects
        const recipeDocs = await Promise.all(
          idList.map(async (id) => {
            const recipeRef = doc(db, "recipes", id);
            const recipeSnap = await getDoc(recipeRef);
            return recipeSnap.exists() ? recipeSnap.data() : null;
          })
        );

        const filteredRecipes = recipeDocs.filter(Boolean);
        setWatchList(filteredRecipes);
      } else {
        setWatchList([]);
      }
    } catch (error) {
      console.log("error", error);
      setWatchList([]);
    }
  });

  return () => unsubscribe();
}, []);


  const handleAddToWatchList = async (recipeObj) => {
  if (!recipeObj || !recipeObj.idMeal) return;
  const user = auth.currentUser;
  if (!user) {
    alert("Please log in to add recipes to your watchlist.");
    return;
  }

  const alreadyInList = watchList.some(r => r.idMeal === recipeObj.idMeal);
  if (alreadyInList) return;

  setWatchList((prev) => [...prev, recipeObj]);
   console.log("added to firebase");
  
  if (user) {
    const userRef = doc(db, "users", user.uid);
    const recipeRef = doc(db, "recipes", recipeObj.idMeal);

    try {
      await setDoc(recipeRef, recipeObj);
      await updateDoc(userRef, {
        cookLater: arrayUnion(recipeObj.idMeal),
      });
       console.log("added to watchlist");
    } catch (err) {
      console.error("Error adding to Firestore:", err);
    }
  }
};

const handleRemoveFromWatchList = async (recipeObj) => {
  if (!recipeObj || !recipeObj.idMeal) return;

  const user = auth.currentUser;
 
  if (!user) {
    alert("Please log in to add recipes to your watchlist.");
    return;
  }

  if (user) {
    const userRef = doc(db, "users", user.uid);
    try {
      const newList = watchList.filter((item) => item.idMeal !== recipeObj.idMeal);
      setWatchList(newList);
      console.log("deleting from watchlist");
      await updateDoc(userRef, {
        cookLater: arrayRemove(recipeObj.idMeal)
      });
     console.log('deleting from firebase');
    } catch (err) {
      console.error("Error removing from Firestore:", err);
    }
  }
};
  return (
    <div className="text-black min-h-screen">
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<>
            <Banner />
            {/* <Recipes handleAddToWatchList={handleAddToWatchList} handleRemoveFromWatchList={handleRemoveFromWatchList} watchList={watchList} /> */}
            <AboutUsSection /><RecipeMore/><FeedbackCarousel/><FeedBack />
          </>} />
          <Route path="/cooklater"
            element={<CookLater watchList={watchList} setWatchList={setWatchList} handleRemoveFromWatchList={handleRemoveFromWatchList} />}
          />
          <Route path="/signup" element={<Signup watchList={watchList} setWatchList={setWatchList} />}/>
          <Route path="/Login" element={<Login watchList={watchList} setWatchList={setWatchList} />}/>
          <Route path="/Recipes" element={<Recipes handleAddToWatchList={handleAddToWatchList} handleRemoveFromWatchList={handleRemoveFromWatchList} watchList={watchList} />}/>
          
        </Routes>
        <ChatIcon watchList={watchList} />
      </BrowserRouter>
    </div>
  );
}

export default App;
