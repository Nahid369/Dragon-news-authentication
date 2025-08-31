// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBT5D7WM5Phle2-u7K1vpslEfjBqWugJsE",
  authDomain: "dragon-news-authenticati-988f6.firebaseapp.com",
  projectId: "dragon-news-authenticati-988f6",
  storageBucket: "dragon-news-authenticati-988f6.firebasestorage.app",
  messagingSenderId: "812305886176",
  appId: "1:812305886176:web:d542526aa6c0b771431985",
  measurementId: "G-PJKGRWZW58"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
const analytics = getAnalytics(app);
