import React, { useState, useEffect } from 'react';
import { motion as Motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import logo from "../assets/hero.png";

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Structure', href: '#structure' },
    { name: 'Timeline', href: '#timeline' },
    { name: 'Prizes', href: '#prizes' },
    { name: 'FAQ', href: '#faq' },
  ];

  const menuVariants = {
    closed: {
      opacity: 0,
      y: -20,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    closed: { opacity: 0, x: -10 },
    open: { opacity: 1, x: 0 }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled ? 'bg-hacker-dark/90 backdrop-blur-xl border-b border-hacker-primary/10 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.3)]' : 'bg-transparent py-8'
    }`}>
      {/* Scroll Progress Bar */}
      <Motion.div
        className="absolute top-0 left-0 right-0 h-[2px] bg-hacker-primary origin-left z-50"
        style={{ scaleX }}
      />

      <div className="container mx-auto px-6 flex justify-between items-center">
        <Motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="p-2 rounded-xl bg-hacker-primary/10 border border-hacker-primary/20 group-hover:bg-hacker-primary/20 group-hover:border-hacker-primary/40 transition-all duration-300 relative overflow-hidden">
            <div className="absolute inset-0 bg-hacker-primary/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <img src={logo} alt="PromptWars Logo" className="h-8 w-8 object-contain relative z-10" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white font-tech group-hover:animate-glitch-skew">
            Prompt<span className="text-gradient">Wars</span>
          </span>
        </Motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link, idx) => (
            <Motion.a
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx }}
              key={link.name}
              href={link.href}
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50 hover:text-hacker-primary transition-all duration-300 relative group py-2"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-hacker-primary transition-all duration-300 group-hover:w-full" />
            </Motion.a>
          ))}
          <Motion.a
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            href="https://unstop.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-3.5 bg-hacker-primary text-hacker-dark text-[11px] font-black uppercase tracking-[0.2em] rounded-xl btn-glow btn-cyber active:scale-95 transition-all flex items-center gap-2 overflow-hidden"
          >
            <span className="relative z-10">Register Now</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform relative z-10" />
          </Motion.a>
        </div>

        {/* Mobile Menu Toggle */}
        <Motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="md:hidden text-hacker-primary p-2.5 rounded-xl bg-hacker-primary/5 border border-hacker-primary/20"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </Motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <Motion.div 
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="md:hidden absolute top-full left-0 w-full bg-hacker-dark/98 backdrop-blur-2xl border-b border-hacker-primary/10 py-10 px-8 shadow-2xl"
          >
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <Motion.a
                  variants={itemVariants}
                  key={link.name}
                  href={link.href}
                  className="text-2xl font-black uppercase tracking-widest text-white/40 hover:text-hacker-primary transition-all flex items-center justify-between group"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>{link.name}</span>
                  <ArrowRight className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all text-hacker-primary" />
                </Motion.a>
              ))}
              <Motion.a
                variants={itemVariants}
                href="https://unstop.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-5 bg-hacker-primary text-hacker-dark font-black uppercase tracking-widest rounded-2xl btn-glow shadow-[0_0_30px_rgba(0,255,156,0.2)]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Register Now
              </Motion.a>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
