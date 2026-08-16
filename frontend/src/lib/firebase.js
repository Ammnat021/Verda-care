import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC8JGtr4aqSrmd1tplML41AFVp8zK-ZRt0",
  authDomain: "skin-care-af7c8.firebaseapp.com",
  projectId: "skin-care-af7c8",
  storageBucket: "skin-care-af7c8.firebasestorage.app",
  messagingSenderId: "464377977818",
  appId: "1:464377977818:web:b96943c4d95ea6a7edfee3"
};

const app = getApps()[0] || initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);