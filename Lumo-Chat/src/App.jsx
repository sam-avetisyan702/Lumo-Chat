import React, { useState, useEffect } from "react";
import { auth, db, googleProvider } from "./Firebbase";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import {
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import ChatRoom from "./components/ChatRoom";
import LoginPage from "./components/LoginPage";

function App() {
  const [user, setUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
  }, []);
  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "messages"),
      orderBy("createdAt"),
      limit(50),
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const allMessages = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(allMessages);
    });

    return () => unsubscribe();
  }, [user]);
  const sendMessage = async (e) => {
    e.preventDefault();
    if (newMessage.trim() === "") return;

    await addDoc(collection(db, "messages"), {
      text: newMessage,
      uid: user.uid,
      displayName: user.displayName,
      createdAt: serverTimestamp(),
    });
    setNewMessage("");
  };
  if (!user) {
    return <LoginPage />;
  }

  return (
    <ChatRoom
      user={user}
      messages={messages}
      sendMessage={sendMessage}
      newMessage={newMessage}
      setNewMessage={setNewMessage}
    />
  );
}

export default App;
