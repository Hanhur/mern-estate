// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: "mern-estate-cd7d6.firebaseapp.com",
    projectId: "mern-estate-cd7d6",
    storageBucket: "mern-estate-cd7d6.firebasestorage.app",
    messagingSenderId: "529213515719",
    appId: "1:529213515719:web:8446faae25ff05971c1be2"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);