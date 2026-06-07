import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyD8fCqRwO_ogyKjKC7zPMam8jnbGKfEHEM",
  authDomain: "rcwebsitevitc.firebaseapp.com",
  projectId: "rcwebsitevitc",
  storageBucket: "rcwebsitevitc.firebasestorage.app",
  messagingSenderId: "11218723260",
  appId: "1:11218723260:web:ea1922d942a2760d488bb9",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function test() {
  try {
    const docRef = await addDoc(collection(db, "connection_test"), {
      timestamp: new Date(),
      status: "success"
    });
    console.log("SUCCESS");
    process.exit(0);
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
test();
