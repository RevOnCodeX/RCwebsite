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

const eventsData = [
  {
    title: "CodeVolt '25",
    date: 'March 3-4, 2025',
    time: '48 Hrs',
    location: 'VIT Chennai',
    description: 'A 48-hour hackathon fostering innovation, problem-solving, collaboration, and career opportunities.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80',
    seats: 'Upcoming',
    slidesLink: '',
    createdAt: new Date().getTime()
  }
];

async function seed() {
  for (const event of eventsData) {
    await addDoc(collection(db, 'events'), event);
  }
  console.log("SEEDED EVENTS");
  process.exit(0);
}
seed();
