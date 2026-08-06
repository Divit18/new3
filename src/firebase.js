import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
// IMPORTANT: Replace these placeholders with your actual Firebase config!
const firebaseConfig = {
  apiKey: "AIzaSyC6AJHhJOeK03SGL-5k8bpWCjKNcFUV3To",
  authDomain: "new3-e24bb.firebaseapp.com",
  projectId: "new3-e24bb",
  storageBucket: "new3-e24bb.firebasestorage.app",
  messagingSenderId: "328198129453",
  appId: "1:328198129453:web:6ecf2221973019571475a4",
  measurementId: "G-0LMJENT541"
};

let app;
let auth;
let googleProvider;

try {
  // Initialize Firebase
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  googleProvider = new GoogleAuthProvider();
} catch (error) {
  console.error("Firebase initialization failed:", error);
}

export { auth, googleProvider };
