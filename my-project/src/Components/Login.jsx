import React from "react";
import RM from '../assets/rm.png';
import { useState } from "react";
import { useNavigate } from 'react-router';
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "../firebase";
import db from "../firebase";
import { doc, getDoc } from "firebase/firestore";


function Login({ watchlist, setWatchList }) {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const userDoc = await getDoc(doc(db, "users", user.uid));

    if (userDoc.exists()) {
      alert("Login successful!");
    } else {
      alert("Your account exists, but no user data found in the database.");
    }
  } catch (error) {
    let message = "";

    switch (error.code) {
      case "auth/user-not-found":
        message = "No account found with this email.";
        break;
      case "auth/wrong-password":
        message = "Incorrect password. Please try again.";
        break;
      case "auth/invalid-email":
        message = "Invalid email format.";
        break;
      case "auth/too-many-requests":
        message = "Too many failed attempts. Please try again later.";
        break;
      default:
        message = "Login failed. Please try again.";
        break;
    }

    alert(message);
  }
};



    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email.trim() || !password.trim()) {
            alert("Please fill all the details");
            return;
        }
        if (!email || !email.endsWith("@gmail.com")) {
            alert("Email must be a Gmail address (e.g., yourname@gmail.com)");
            return;
        }
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{6,}$/;
        if (!passwordRegex.test(password)) {
            alert("Password must be at least 6 characters long and include 1 letter, 1 number, and 1 special character.");
            return;
        }

        console.log("Email:", email);
        console.log("Password:", password);

        await login(email, password);
        setEmail("");
        setPassword("");
        navigate("/");
    };

    return (
        <div className="h-[80vh] w-[80-vh] flex font-sans">

            <div className="w-1/2 flex items-center justify-center p-4 bg-white bg-gray-200">
                <img src={RM} alt="RM" className="w-[50vh] object-contain hover:scale-110 transition duration-300" />
            </div>


            <div className="w-1/2 flex flex-col px-10 bg-white">

                <div className="h-screen flex items-center">

                    <div className="w-[70vh] h-[70vh] p-8 rounded-lg shadow-lg -ml-6">
                        <div className="mb-6 space-x-4 text-center">
                            <button className="bg-green-500 text-white font-semibold px-4 py-2 rounded-full transition">
                                Login
                            </button>
                            <button onClick={() => navigate('/signup')} className="bg-white text-green-500 font-semibold px-4 py-2 rounded-full ">
                                Sign Up
                            </button>
                        </div>
                        <h2 className="text-2xl font-bold mb-1 text-gray-800 text-center">Login to  Your Account</h2>
                        <p className="text-sm text-gray-500 mb-6 text-center">Get Your recipe today!</p>
                        <div className="space-y-4">
                            <input
                                type="email"
                                placeholder="Enter Your E-mail"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                            />
                            <input
                                type="password"
                                placeholder="Enter Your Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                            />
                            <button onClick={handleSubmit} className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-md shadow-md transition duration-200 text-sm">
                                Login
                            </button>
                        </div>
                    </div>
                </div>


            </div>
        </div>
    );
}

export default Login;
