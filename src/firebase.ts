import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyB3IJljWSb7jHKSesK0Xh7o0tsca5xJ3jo",
  authDomain: "nwitter-reloaded-67a6f.firebaseapp.com",
  projectId: "nwitter-reloaded-67a6f",
  storageBucket: "nwitter-reloaded-67a6f.firebasestorage.app",
  messagingSenderId: "513036599805",
  appId: "1:513036599805:web:2854a2659b08d068715994"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const storage = getStorage(app);

export const db = getFirestore(app);