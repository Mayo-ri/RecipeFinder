import React, { useState } from "react";
import { useNavigate } from "react-router";
import RM from '../assets/rm.png';
import { setDoc, doc } from "firebase/firestore";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import db from "../firebase";

const Signup = ({ setWatchList }) => {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignupRequest = async (name, email, password) => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            await setDoc(doc(db, "users", user.uid), {
                uid: user.uid,
                name: name,
                email: email,
                cookLater: [],
                password:password
            });

            alert("Signup successful!");
        } catch (error) {
            if (error.code === "auth/email-already-in-use") {
                alert("Email already registered. Try logging in.");
            } else if (error.code === "auth/invalid-email") {
                alert("Invalid email address.");
            } else{
                console.error("Signup error:", error.message);
                alert("Signup failed: " + error.message);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name.trim() || !email.trim() || !password.trim()) {
            alert("Please fill all the details");
            return;
        }
        if (!email.endsWith("@gmail.com")) {
            alert("Email must be a Gmail address (e.g., yourname@gmail.com)");
            return;
        }
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{6,}$/;
        if (!passwordRegex.test(password)) {
            alert("Password must be at least 6 characters long and include 1 letter, 1 number, and 1 special character.");
            return;
        }


        await handleSignupRequest(name, email, password);

        setEmail("");
        setName("");
        console.log("signup successfully");
        setPassword("");
        navigate("/login");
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
                            <button onClick={() => navigate('/login')} className="text-gray-700 font-medium hover:text-green-500 transition-colors">
                                Login
                            </button>
                            <button className="text-white bg-green-500 px-5 py-2 rounded-full font-semibold transition">
                                Sign Up
                            </button>
                        </div>
                        <h2 className="text-2xl font-bold mb-1 text-gray-800 text-center">Create Your Account</h2>
                        <p className="text-sm text-gray-500 mb-6 text-center">Join the recipe community today!</p>
                        <div className="space-y-4">
                            <input
                                type="email"
                                placeholder="Enter Your E-mail"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                            />
                            <input
                                type="text"
                                placeholder="Enter Your Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                            />
                            <input
                                type="password"
                                placeholder="Enter Your Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                            />
                            <button
                                onClick={handleSubmit}
                                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-md shadow-md transition duration-200 text-sm"
                            >
                                Submit
                            </button>
                            
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
