// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBDVjNh9T6vcV5EypXh4HaG9D2r1gEJDx8",
  authDomain: "flashfeast-b724e.firebaseapp.com",
  projectId: "flashfeast-b724e",
  storageBucket: "flashfeast-b724e.appspot.com",
  messagingSenderId: "204930172888",
  appId: "1:204930172888:web:9d951909d49d672df6d4ad"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export auth and Google provider
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
