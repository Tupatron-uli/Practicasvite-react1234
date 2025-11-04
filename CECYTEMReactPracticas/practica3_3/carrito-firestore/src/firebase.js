import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAxbdwty1I5hgIWAtstZ1bh6IkyNM7xni0",
  authDomain: "cecytemreactpracticas-fbc4b.firebaseapp.com",
  projectId: "cecytemreactpracticas-fbc4b",
  storageBucket: "cecytemreactpracticas-fbc4b.firebasestorage.app",
  messagingSenderId: "517196895083",
  appId: "1:517196895083:web:97dacb0f2077181e9cf22e",
  measurementId: "G-RFK368KE9L"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
