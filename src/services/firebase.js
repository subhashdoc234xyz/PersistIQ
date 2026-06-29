import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  GithubAuthProvider,
  signInAnonymously,
  signOut,
  onAuthStateChanged
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey:             import.meta.env.VITE_FIREBASE_API_KEY || "placeholder-key",
  authDomain:         import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "placeholder.firebaseapp.com",
  projectId:          import.meta.env.VITE_FIREBASE_PROJECT_ID || "placeholder-id",
  messagingSenderId:  import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "000000000000",
  appId:              import.meta.env.VITE_FIREBASE_APP_ID || "1:000000000000:web:0000000000000000000000",
};

let app;
try {
  app = initializeApp(firebaseConfig);
} catch (error) {
  console.error("Firebase initialization error:", error);
}

export const auth    = app ? getAuth(app) : null;
export const db      = app ? getFirestore(app) : null;
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();
