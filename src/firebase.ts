import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyD8fCqRwO_ogyKjKC7zPMam8jnbGKfEHEM",
  authDomain: "rcwebsitevitc.firebaseapp.com",
  projectId: "rcwebsitevitc",
  storageBucket: "rcwebsitevitc.firebasestorage.app",
  messagingSenderId: "11218723260",
  appId: "1:11218723260:web:ea1922d942a2760d488bb9",
  measurementId: "G-RQQB8L7L06"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export instances
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
