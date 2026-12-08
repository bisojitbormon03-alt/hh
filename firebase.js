import { initializeApp } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDX4L1S3pZtFAoY28HDhCwv8Jp0BMrddb4",
  authDomain: "app-deta-9107e.firebaseapp.com",
  databaseURL: "https://app-deta-9107e-default-rtdb.firebaseio.com",
  projectId: "app-deta-9107e",
  storageBucket: "app-deta-9107e.firebasestorage.app",
  messagingSenderId: "296341180391",
  appId: "1:296341180391:web:53d645aa7354bda9eb3742",
  measurementId: "G-YWPWVDGKK3"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);