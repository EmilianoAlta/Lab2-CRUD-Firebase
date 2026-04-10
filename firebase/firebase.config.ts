import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAMyTyhWDs5Zr-6xKLckJttdKpjZclFA2w",
  authDomain: "crud-firebase-44a6d.firebaseapp.com",
  projectId: "crud-firebase-44a6d",
  storageBucket: "crud-firebase-44a6d.firebasestorage.app",
  messagingSenderId: "107427138486",
  appId: "1:107427138486:web:64c020dd76044d6de84f17",
  measurementId: "G-QKCMLJBZ2Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db }
