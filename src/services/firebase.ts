// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import exp from "constants";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB8sJ_eYr6iwMGCRqBTwZaPPgtQcjCd5Mw",
  authDomain: "mlbb-tournament-5c247.firebaseapp.com",
  projectId: "mlbb-tournament-5c247",
  storageBucket: "mlbb-tournament-5c247.firebasestorage.app",
  messagingSenderId: "34402836961",
  appId: "1:34402836961:web:acf6ff03c9bd2e18f532a0",
  measurementId: "G-KVFN9XZ4ET"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app);
export { app };
