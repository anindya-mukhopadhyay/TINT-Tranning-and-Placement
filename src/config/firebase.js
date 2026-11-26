// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
export const firebaseConfig = {
  apiKey: "AIzaSyAUAP_Q7J8vKnps2BeD5imPDi0vXyOudtg",
  authDomain: "tranning-and-placement.firebaseapp.com",
  projectId: "tranning-and-placement",
  storageBucket: "tranning-and-placement.firebasestorage.app",
  messagingSenderId: "487256118215",
  appId: "1:487256118215:web:8a03a228161d6649f4ffe2",
  measurementId: "G-VNLNR8S0MC"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Analytics safely for web environments
let analytics = null;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  }).catch(() => {
    // Graceful fallback if analytics is blocked by adblock or unsupported in sandbox
  });
}

export { analytics };
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
