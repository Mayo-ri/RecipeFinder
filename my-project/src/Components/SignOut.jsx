import React, { useState } from "react";
import {signOut} from "firebase/auth";
import { auth } from "../firebase";

function SigOut ({ setWatchList }) {
    const handleSignOut = async () => {
        try {
            await signOut(auth);
            setWatchList([]);
            navigate("/login");
        } catch (error) {
            alert("Error during signout:", error.message);
        }
    }
  
    return(
        <>
        <button onClick={handleSignOut} className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-md shadow-md transition duration-200 text-sm"> Submit</button>
        </>
    )
    
};

export default SignOut;
