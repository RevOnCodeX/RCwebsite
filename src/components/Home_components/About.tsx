import React, { useState, useEffect, Component } from 'react';
import Spline from '@splinetool/react-spline';
import { motion } from 'framer-motion';
import { Cpu, Wrench, Rocket } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase';

// ─── Error Boundary ────────────────────────────────────────────────────────────
class SplineErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error) {
    console.warn('Spline failed to load (WebGL not supported):', error.message);
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

// ─── Pillars Data ─────────────────────────────────────────────────────────────
const pillars = [
  {
    title: 'Learn',
    description: 'Master new technologies through expert-led workshops, guest lectures, and peer-to-peer mentoring.',
    icon: <Cpu size={32} className="text-orange-400" />
  },
  {
    title: 'Build',
    description: 'Get hands-on experience turning raw components and code into fully functional robotic systems.',
    icon: <Wrench size={32} className="text-orange-400" />
  },
  {
    title: 'Innovate',
    description: 'Push the boundaries of whats possible by competing in national hackathons and solving real-world problems.',
    icon: <Rocket size={32} className="text-orange-400" />
  }
];

// ─── About Component ───────────────────────────────────────────────────────────
const About = () => {
  const [splineLoaded, setSplineLoaded] = useState(false);
  const [aboutData, setAboutData] = useState({
    heading1: "ELECTRIFY. CODE. INNOVATE.",
    paragraph1: "The Robotics Club at VIT Chennai is where imagination meets engineering. We exist to help students build, break, and innovate across the exciting fields of AI, machine learning, and embedded systems. Whether it's crafting autonomous drones, building battle-ready bots, or tackling real-world problems with smart automation, we provide the tools, mentorship, and community to make it happen. From absolute beginners to seasoned hardware hackers, this is your playground to turn big ideas into reality.",
    missionHeading: "Shaping the Future of Robotics",
    missionParagraph1: "We envision a space where raw curiosity meets creativity.",
    missionParagraph2: "We don't just build robots. We empower students to design real-world solutions through hands-on innovation and teamwork."
  });

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'content', 'about'));
        if (docSnap.exists()) {
          setAboutData(docSnap.data() as any);
        }
      } catch (err) {
        console.error("Failed to fetch about text from Firestore:", err);
      }
    };
    fetchAboutData();
  }, []);

  return (
    <section id="about" className="py-24 bg-neutral-950 relative overflow-hidden">
      {/* Decorative Background Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl mb-6 font-heading font-bold
            bg-gradient-to-r from-yellow-300 to-orange-500
            bg-[length:200%_200%] bg-clip-text text-transparent
            animate-gradient-x">
            {aboutData.heading1}
          </h1>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-8"></div>
          <p className="max-w-3xl mx-auto text-neutral-300 text-lg leading-relaxed">
            {aboutData.paragraph1}
          </p>
        </motion.div>

        {/* Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-24">
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 p-8 rounded-2xl hover:border-orange-500/50 hover:bg-neutral-800/50 transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-neutral-950 rounded-xl flex items-center justify-center mb-6 border border-neutral-800 group-hover:border-orange-500/50 transition-colors shadow-inner shadow-orange-500/5">
                {pillar.icon}
              </div>
              <h3 className="text-2xl font-bold text-white font-heading mb-3">{pillar.title}</h3>
              <p className="text-neutral-400 leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Vision Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-6xl mx-auto bg-neutral-900/40 backdrop-blur-md border border-neutral-800 rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle internal gradient for the vision box */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent pointer-events-none"></div>

          <div className="flex flex-col lg:flex-row items-center relative z-10 gap-12">
            
            {/* Text Content */}
            <div className="lg:w-1/2">
              <div className="inline-block px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 text-sm font-semibold tracking-wider uppercase mb-6">
                Our Mission
              </div>
              <h2 className="text-4xl font-bold mb-6 font-heading text-white">{aboutData.missionHeading}</h2>
              <p className="text-neutral-300 mb-6 text-lg leading-relaxed">
                {aboutData.missionParagraph1}
              </p>
              <p className="text-neutral-400 text-lg leading-relaxed">
                {aboutData.missionParagraph2}
              </p>
            </div>

            {/* Spline Robot Container */}
            <div className="lg:w-1/2 flex justify-center items-center w-full relative">
              {/* Glowing orb behind the robot */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-orange-500/20 rounded-full blur-[80px] pointer-events-none"></div>
              
              <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] relative">
                <SplineErrorBoundary>
                  {/* Spinner until Spline fires onLoad */}
                  {!splineLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center z-20">
                      <div className="w-8 h-8 border-2 border-orange-500/30 border-t-orange-500 rounded-full animate-spin" />
                    </div>
                  )}
                  <Spline
                    scene="https://prod.spline.design/uP8FxAJpRdIs-ei6/scene.splinecode"
                    className="w-full h-full relative z-10 drop-shadow-[0_0_15px_rgba(245,158,11,0.2)]"
                    onLoad={() => setSplineLoaded(true)}
                  />
                </SplineErrorBoundary>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
