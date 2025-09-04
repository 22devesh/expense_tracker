import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBcIOM8SgHoYiz5Sp73ZR5WPaz2yLx4ZVY",
  authDomain: "expense-tracker-583c0.firebaseapp.com",
  projectId: "expense-tracker-583c0",
  storageBucket: "expense-tracker-583c0.firebasestorage.app",
  messagingSenderId: "800767611214",
  appId: "1:800767611214:web:03292463ddd0ffec9f0e1f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);