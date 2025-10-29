import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCUKk5wsMxedN9YKqaGeSKSwiPMY3JHWaU",
  authDomain: "down-syndrome-bd35a.firebaseapp.com",
  projectId: "down-syndrome-bd35a",
  storageBucket: "down-syndrome-bd35a.firebasestorage.app",
  messagingSenderId: "111168532009",
  appId: "1:111168532009:web:47fed6c803168f4bd3f638",
  measurementId: "G-W3NE12NSKR"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, auth, db, storage };
