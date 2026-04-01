import React, { useEffect } from 'react';
import Background from './components/Background';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import EventStructure from './components/EventStructure';
import Timeline from './components/Timeline';
import Prizes from './components/Prizes';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import HackerBootLoader from './components/HackerBootLoader';
import { AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [isBooting, setIsBooting] = React.useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsBooting(false);
    }, 2400);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-[#00FF9C] selection:text-black bg-transparent overflow-x-hidden">
      <div className="noise-bg" />
      <AnimatePresence>{isBooting && <HackerBootLoader />}</AnimatePresence>
      <Background />
      <Navbar />
      <main className={`relative z-10 transition-opacity duration-500 ${isBooting ? 'opacity-0' : 'opacity-100'}`}>
        <Hero />
        <About />
        <EventStructure />
        <Timeline />
        <Prizes />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
