import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyAJnUytyKMHXF4sM_DEzafnCDHO2id6pMk",
  authDomain: "login-firebase-3bgb.firebaseapp.com",
  projectId: "login-firebase-3bgb",
  storageBucket: "login-firebase-3bgb.firebasestorage.app",
  messagingSenderId: "20926016848",
  appId: "1:20926016848:web:34e8f1ef93b1c2cf37d055",
  measurementId: "G-W16F9LL606"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);