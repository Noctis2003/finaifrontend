@AGENTS.md
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBQetpeB9kqq2imTT4_2n2wzxl3ND3QN7E",
  authDomain: "merger-34714.firebaseapp.com",
  projectId: "merger-34714",
  storageBucket: "merger-34714.firebasestorage.app",
  messagingSenderId: "823906279604",
  appId: "1:823906279604:web:6bdaccde07cf5e467837e1",
  measurementId: "G-PVNPEGFM9J"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);