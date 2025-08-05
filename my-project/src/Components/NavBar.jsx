import React from 'react';
import logo from '../assets/logo.png';
import { NavLink } from 'react-router';
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useEffect, useState } from "react";
import AuthButton from "./AuthButton";
import { useNavigate } from "react-router";


function NavBar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await signOut(auth);
    navigate("/login");
  };
  return (
    <div className="flex justify-between items-center shadow-md">

      <div className="flex items-center space-x-8">
        <img className="w-[130px]" src={logo} alt="Logo" />

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-white bg-green-500 px-4 py-2 rounded-full font-semibold transition"
              : "text-gray-700 font-semibold hover:text-white hover:bg-green-500 px-4 py-2 rounded-full transition"
          }
        >
          Home
        </NavLink>
         <NavLink
          to="/Recipes"
          className={({ isActive }) =>
            isActive
              ? "text-white bg-green-500 px-4 py-2 rounded-full font-semibold transition"
              : "text-gray-700 font-semibold hover:text-white hover:bg-green-500 px-4 py-2 rounded-full transition"
          }
        >
          Recipes
        </NavLink>
        <NavLink
          to="/cooklater"
          className={({ isActive }) =>
            isActive
              ? "text-white bg-green-500 px-4 py-2 rounded-full font-semibold transition"
              : "text-gray-700 font-semibold hover:text-white hover:bg-green-500 px-4 py-2 rounded-full transition"
          }
        >
          Cook Later
        </NavLink>
        </div>
        <div className='flex gap-4 items-center'>
          <AuthButton />
        </div>
      </div>
    

  );
}

export default NavBar;

