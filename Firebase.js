import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const FirebaseConfig = {
  apiKey: "AIzaSyD3V-dRnrgkzrIDVZ_EZVEkUEKD1kJnX6A",
  authDomain: "optasiaplus-6a7cd.firebaseapp.com",
  projectId: "optasiaplus-6a7cd",
  storageBucket: "optasiaplus-6a7cd.appspot.com",
  messagingSenderId: "1008825931445",
  appId: "1:1008825931445:web:422da976254b3a1833d0fc",
  measurementId: "G-D5Z8MLQECH",
};

export const app = initializeApp(FirebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
