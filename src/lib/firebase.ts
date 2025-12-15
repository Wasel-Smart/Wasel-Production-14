import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

// --- IMPORTANT: YOUR ACTION REQUIRED --- 
// 1. Go to your Firebase project console.
// 2. Go to Project Settings -> General tab.
// 3. Under "Your apps", find your web app and copy the firebaseConfig object.
// 4. Paste it here, replacing the placeholder object below.

const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY_HERE",
  authDomain: "PASTE_YOUR_AUTH_DOMAIN_HERE",
  projectId: "PASTE_YOUR_PROJECT_ID_HERE",
  storageBucket: "PASTE_YOUR_STORAGE_BUCKET_HERE",
  messagingSenderId: "PASTE_YOUR_MESSAGING_SENDER_ID_HERE",
  appId: "PASTE_YOUR_APP_ID_HERE",
  measurementId: "PASTE_YOUR_MEASUREMENT_ID_HERE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics and Crashlytics (they are part of the same SDK)
export const analytics = isSupported().then(yes => yes ? getAnalytics(app) : null);

// By initializing Analytics, Crashlytics is automatically enabled to log
// unhandled exceptions when your app is deployed.

export const firebaseApp = app;
