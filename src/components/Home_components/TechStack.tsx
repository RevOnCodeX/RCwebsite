import React from 'react';
import { motion } from 'framer-motion';

const techItems = [
  'ROS 2', 'OpenCV', 'Python', 'C++', 'Arduino', 'Raspberry Pi', 
  'TensorFlow', 'PyTorch', 'SolidWorks', 'ESP32', 'Altium Designer',
  'Linux', 'PID Control', 'Computer Vision', 'Deep Learning', 'Embedded C'
];

const TechStack = () => {
  return (
    <section className="py-12 bg-neutral-950 border-y border-neutral-900 overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-neutral-950 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-neutral-950 to-transparent z-10 pointer-events-none"></div>
      
      <div className="flex gap-8 items-center w-max">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 25,
            ease: "linear",
            repeat: Infinity,
          }}
          className="flex gap-8 items-center"
        >
          {/* Double the array for seamless infinite scroll */}
          {[...techItems, ...techItems].map((item, index) => (
            <div 
              key={index}
              className="px-6 py-3 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-400 font-heading tracking-wider whitespace-nowrap text-lg hover:border-orange-500 hover:text-orange-400 transition-colors cursor-default shadow-lg"
            >
              {item}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
