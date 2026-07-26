import { initializeApp } from "firebase/app";

import {
getAuth
} from "firebase/auth";

import {
getFirestore
} from "firebase/firestore";

const firebaseConfig = {
      apiKey: "AIzaSyBfZ0BmMA4UDwX86jfcaEfuTkuxH7BdI0w",
  authDomain: "road-safety-10140.firebaseapp.com",
  projectId: "road-safety-10140",
  storageBucket: "road-safety-10140.firebasestorage.app",
  messagingSenderId: "945030062672",
  appId: "1:945030062672:web:727b14ef1ff99b1069e755",
  measurementId: "G-FT28LKNJT5"
};

const app=initializeApp(firebaseConfig);

export const auth=getAuth(app);

export const db=getFirestore(app);





















