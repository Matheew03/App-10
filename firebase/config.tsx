// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyD8eAn6_NlGj2nWkFk6RSDK0EfgZYx_C1Y",
    authDomain: "app-06-19b0e.firebaseapp.com",
    databaseURL: "https://app-06-19b0e-default-rtdb.firebaseio.com",
    projectId: "app-06-19b0e",
    storageBucket: "app-06-19b0e.firebasestorage.app",
    messagingSenderId: "477303649530",
    appId: "1:477303649530:web:653326001d42b186ee8543"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase();