import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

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

const aboutData = {
  heading1: "ELECTRIFY. CODE. INNOVATE.",
  paragraph1: "The Robotics Club at VIT Chennai is where imagination meets engineering. We exist to help students build, break, and innovate across the exciting fields of AI, machine learning, and embedded systems. Whether it's crafting autonomous drones, building battle-ready bots, or tackling real-world problems with smart automation, we provide the tools, mentorship, and community to make it happen. From absolute beginners to seasoned hardware hackers, this is your playground to turn big ideas into reality.",
  missionHeading: "Shaping the Future of Robotics",
  missionParagraph1: "We envision a space where raw curiosity meets creativity.",
  missionParagraph2: "We don't just build robots. We empower students to design real-world solutions through hands-on innovation and teamwork."
};

const placeholderImage = 'https://ui-avatars.com/api/?name=Photo+Here&background=171717&color=f59e0b&size=400';
const teamMembers = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  name: `Name Here`,
  role: i < 2 ? (i === 0 ? 'Club Secretary' : 'Club Manager') : 'Core Team Member',
  image: placeholderImage,
  bio: 'Biography coming soon...',
  social: {
    linkedin: '#',
    github: '#',
    email: 'contact@example.com',
    instagram: '#'
  }
}));

async function seed() {
  try {
    await setDoc(doc(db, 'content', 'about'), aboutData);
    await setDoc(doc(db, 'content', 'team'), { members: teamMembers });
    console.log("SEEDED CONTENT");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}
seed();
