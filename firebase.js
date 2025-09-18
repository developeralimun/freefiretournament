
// Firebase Configuration
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyD7E0Gi709RoYUM2AsuhnNvelsLcoIG-eU",
  authDomain: "bong-tournament-93a1d.firebaseapp.com",
  databaseURL: "https://bong-tournament-93a1d-default-rtdb.firebaseio.com",
  projectId: "bong-tournament-93a1d",
  storageBucket: "bong-tournament-93a1d.firebasestorage.app",
  messagingSenderId: "356282889407",
  appId: "1:356282889407:web:203b2d1bb5197b998b420a",
  measurementId: "G-90G5QNYW7F"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
