import React from 'react';
import Hero from './Home_components/Hero';
import About from './Home_components/About';
import TechStack from './Home_components/TechStack';
import HighlightsGallery from './Home_components/HighlightsGallery';
import FeaturedProjects from './Home_components/FeaturedProjects';

const Home = () => {
  return (
    <div className="bg-neutral-950">
      <Hero />
      <About />
      <TechStack />
      <HighlightsGallery />
      <FeaturedProjects />
    </div>
  );
};

export default Home;