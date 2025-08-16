'use client';

import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCBZlyqt4gKFzE9l9cczYtYIT7fU0TsQM4",
  authDomain: "wirio-efc97.firebaseapp.com",
  projectId: "wirio-efc97",
  storageBucket: "wirio-efc97.appspot.com",
  messagingSenderId: "679090595723",
  appId: "1:679090595723:web:90bc959ce0787687a3318e",
  measurementId: "G-337NFSZ7N6"
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { db, auth, storage };
