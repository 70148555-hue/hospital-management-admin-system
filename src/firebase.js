// Import Firebase functions
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA-NNZKqoySIA8ij-lODbTRybMcgxzYR4o",
  authDomain: "hospital-management-syst-e544b.firebaseapp.com",
  projectId: "hospital-management-syst-e544b",
  storageBucket: "hospital-management-syst-e544b.firebasestorage.app",
  messagingSenderId: "367147117935",
  appId: "1:367147117935:web:6358acf82c5ff3749a4c9a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Authentication
export const auth = getAuth(app);

// Firestore Database
export const db = getFirestore(app);