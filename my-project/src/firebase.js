import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDGFsNAgZQe9M_GbBqKYmodyeJpyx0DfB8",
  authDomain: "homecooked-226e0.firebaseapp.com",
  projectId: "homecooked-226e0",
  storageBucket: "homecooked-226e0.firebasestorage.app",
  messagingSenderId: "715846424918",
  appId: "1:715846424918:web:6b7e26e7e236983ae99ef7",
  measurementId: "G-9EECCNHW5P"
};


const app = initializeApp(firebaseConfig);

const db=getFirestore(app);


export default db;
export const auth = getAuth(app);