import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDWWrxf1gjV0v3Y45emSkTk16KlQKK9YlA",
  authDomain: "chat-61c7f.firebaseapp.com",
  databaseURL: "https://chat-61c7f-default-rtdb.firebaseio.com",
  projectId: "chat-61c7f",
  storageBucket: "chat-61c7f.firebasestorage.app",
  messagingSenderId: "695689587528",
  appId: "1:695689587528:web:25ae070bbde3c2e72d617d",
  measurementId: "G-3PH5BGK06K"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();