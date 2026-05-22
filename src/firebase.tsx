import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";  

const firebaseConfig = {
  apiKey: "AIzaSyDd2QwpxclJd7BHnX3rbTHZZ3Mzr-uvItM",
  authDomain: "avformadora3-f0fe1.firebaseapp.com",
  projectId: "avformadora3-f0fe1",
  storageBucket: "avformadora3-f0fe1.firebasestorage.app",
  messagingSenderId: "784841714604",
  appId: "1:784841714604:web:9d9dda1f14ceef7aa72809",
  measurementId: "G-Y0V73MCZK3"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

console.log("✅ Firebase configurado com sucesso!", db);