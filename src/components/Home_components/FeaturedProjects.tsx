import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const featuredProjects = [
  {
    id: 1,
    title: 'Autonomous Maze Solver Robot',
    description: 'A robot that uses ultrasonic sensors and advanced algorithms to navigate and solve complex mazes autonomously.',
    image: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'robotics',
    tags: ['Arduino', 'Sensors', 'Algorithms']
  },
  {
    id: 6,
    title: 'Robotic Arm with Computer Vision',
    description: 'Precision robotic arm that can identify, pick up, and sort objects based on their color and shape.',
    image: 'https://images.pexels.com/photos/4816921/pexels-photo-4816921.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'robotics',
    tags: ['Computer Vision', 'Servos', 'Machine Learning']
  },
  {
    id: 3,
    title: 'Gesture-Controlled Drone',
    description: 'Custom-built drone that responds to hand gestures captured by a camera and processed using computer vision.',
    image: 'https://images.pexels.com/photos/336232/pexels-photo-336232.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'robotics',
    tags: ['Computer Vision', 'Drone', 'Embedded Systems']
  }
];

const FeaturedProjects = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-neutral-950 border-t border-neutral-900">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 font-heading bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-neutral-300 text-lg">
            A glimpse into the hardware and software systems built by our members.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {featuredProjects.map((project, index) => (
            <motion.div 
              key={project.id} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-neutral-900 rounded-xl overflow-hidden transition-all hover:transform hover:-translate-y-2 hover:shadow-lg hover:shadow-orange-500/10 group border border-neutral-800"
            >
              <div className="h-56 overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 to-transparent opacity-80"></div>
                <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
                  {project.tags.map((tag, idx) => (
                    <span 
                      key={idx} 
                      className="px-2 py-1 bg-neutral-950/80 border border-neutral-700 text-xs rounded-full text-orange-400 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-orange-400 transition-colors font-heading">
                  {project.title}
                </h3>
                <p className="text-neutral-400 mb-6 text-sm">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold tracking-wider text-orange-500 uppercase">
                    {project.category}
                  </span>
                  <button className="flex items-center text-sm font-medium text-neutral-300 hover:text-orange-400 transition-colors">
                    <span className="mr-1">View Details</span>
                    <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <button 
            onClick={() => window.open('https://github.com', '_blank')}
            className="px-8 py-3 bg-neutral-900 hover:bg-neutral-800 rounded-md border border-neutral-800 hover:border-orange-500/50 transition-all font-medium inline-flex items-center text-white"
          >
            <Code size={18} className="mr-2" />
            View All Projects on GitHub
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
