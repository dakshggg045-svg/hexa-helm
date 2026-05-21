import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDeJvxUOcY_C3IxSmdp1SnxQ4JnEo3sr8w",
  authDomain: "hexa-helm.firebaseapp.com",
  projectId: "hexa-helm",
  storageBucket: "hexa-helm.firebasestorage.app",
  messagingSenderId: "566969528440",
  appId: "1:566969528440:web:7dd9dfe33fa25e36997d8d"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
