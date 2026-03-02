import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCyX4oWxV4NsmFVfXsIu7vydQt50MCQhUY",
  authDomain: "japan-sir.firebaseapp.com",
  projectId: "japan-sir",
  storageBucket: "japan-sir.firebasestorage.app",
  messagingSenderId: "915305672634",
  appId: "1:915305672634:web:46cc61e5aeb7b1e74ab783",
  measurementId: "G-JK2815CJPG"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { app, analytics, auth, db };
