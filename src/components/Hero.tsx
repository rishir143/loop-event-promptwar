import React from "react";
import { motion as Motion } from "framer-motion";
import { Calendar, Users, MapPin, ChevronRight, Sparkles } from "lucide-react";
import War3DComponents from "./War3DComponents";

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-transparent">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full scanline animate-scan-line pointer-events-none opacity-20" />
      
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-hacker-primary/5 blur-[120px] rounded-full pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-hacker-accent/5 blur-[150px] rounded-full pointer-events-none animate-pulse-slow delay-1000" />

      <War3DComponents />
      
      <div className="container mx-auto px-6 flex flex-col items-center text-center relative z-10">
        <Motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl"
        >
          <Motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-hacker-primary/5 border border-hacker-primary/20 text-hacker-primary text-xs font-bold uppercase tracking-[0.3em] mb-12 backdrop-blur-md shadow-glow"
          >
            <Sparkles className="w-4 h-4 animate-pulse" />
            Registrations Open • March 26 - April 6
          </Motion.div>

          <h1 className="text-6xl md:text-[10rem] font-black mb-8 leading-[0.85] tracking-tight text-white font-tech">
            Prompt
            <span className="wars-highlight wars-glitch ml-2 md:ml-4 inline-block hover:animate-glitch-skew cursor-default" data-text="Wars">
              Wars
            </span>
          </h1>
          
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="space-y-4 mb-16"
          >
            <p className="text-xl md:text-4xl font-bold text-white/90 tracking-tight font-tech uppercase">
              The Ultimate <span className="text-hacker-primary">Prompt Engineering</span> Arena
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-hacker-primary/50" />
              <p className="text-xs md:text-sm text-hacker-primary/60 font-mono tracking-[0.5em] uppercase">
                [ Protocol: AI_DOMINANCE // Status: ACTIVE ]
              </p>
              <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-hacker-primary/50" />
            </div>
          </Motion.div>

          <Motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 mb-20"
          >
            {[
              { icon: Calendar, text: "7 April 2026", label: "Event Date" },
              { icon: Users, text: "50 Students", label: "Capacity" },
              { icon: MapPin, text: "₹200 Entry", label: "Registration" }
            ].map((item, idx) => (
              <div key={idx} className="glass-card cyber-corners p-6 md:p-8 group">
                <div className="corner-bottom-left" />
                <div className="corner-bottom-right" />
                <div className="flex flex-col items-center gap-4">
                  <div className="p-4 rounded-xl bg-hacker-primary/10 text-hacker-primary group-hover:bg-hacker-primary group-hover:text-hacker-dark transition-all duration-500 shadow-glow">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-hacker-primary/40 font-bold">{item.label}</span>
                    <span className="text-sm md:text-base font-bold uppercase tracking-wider text-white group-hover:text-hacker-primary transition-colors">{item.text}</span>
                  </div>
                </div>
              </div>
            ))}
          </Motion.div>

          <Motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col items-center gap-8"
          >
            <a
              href="https://unstop.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-16 md:px-24 py-7 bg-hacker-primary text-hacker-dark font-black text-xl rounded-2xl btn-glow btn-cyber flex items-center justify-center gap-4 active:scale-95 transition-all shadow-[0_0_30px_rgba(0,255,156,0.2)] hover:shadow-[0_0_50px_rgba(0,255,156,0.5)] overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10 uppercase tracking-[0.2em]">Register Now</span>
              <ChevronRight className="relative z-10 w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
            </a>
            <div className="flex items-center gap-4 px-6 py-3 rounded-full border border-hacker-primary/10 bg-hacker-primary/5 backdrop-blur-md">
              <div className="w-2 h-2 rounded-full bg-hacker-primary animate-ping" />
              <p className="text-[10px] text-hacker-primary/60 uppercase tracking-[0.4em] font-bold">
                Restricted AI • Hidden objectives • Real-time ranks
              </p>
            </div>
          </Motion.div>
        </Motion.div>
      </div>
      
      {/* Subtle bottom fade */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-hacker-dark via-hacker-dark/80 to-transparent pointer-events-none z-20" />
    </section>
  );
};

export default Hero;
