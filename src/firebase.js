import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBVRHrEqyBdI8x-CPewUpck323qTZPnDlI",
  authDomain: "lifeos-e4aea.firebaseapp.com",
  projectId: "lifeos-e4aea",
  storageBucket: "lifeos-e4aea.firebasestorage.app",
  messagingSenderId: "129929232025",
  appId: "1:129929232025:web:4f9308153b7515455f4208"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);