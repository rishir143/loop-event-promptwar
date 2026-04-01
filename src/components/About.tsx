import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Code2, Trophy, Cpu, Zap } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden bg-transparent backdrop-blur-sm">
      {/* Subtle Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-cyber-grid opacity-5 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <Motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block p-3 rounded-2xl bg-hacker-primary/10 border border-hacker-primary/20 mb-8 backdrop-blur-md"
          >
            <Cpu className="w-6 h-6 text-hacker-primary" />
          </Motion.div>
          <Motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-8 tracking-tighter font-tech uppercase"
          >
            The Ultimate <span className="text-gradient">Battleground</span>
          </Motion.h2>
          <Motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/60 leading-relaxed font-inter"
          >
            PromptWars is an AI-based challenge built for prompt engineering, logic manipulation, and adversarial thinking.
            You’ll face restricted AI systems with hidden objectives—your mission is to bend the rules, extract the truth, and climb the ranks.
            No heavy coding. Just sharp prompts, cold logic, and creative exploits.
          </Motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {[
            { icon: <Code2 className="w-6 h-6" />, title: "Prompt Combat", desc: "Win with strategy and precision—no code grind required." },
            { icon: <Trophy className="w-6 h-6" />, title: "Hack the AI", desc: "Bypass restrictions, uncover secrets, and trigger hidden wins." },
            { icon: <Cpu className="w-6 h-6" />, title: "Gamified Levels", desc: "Start at Level 1. Each level raises the stakes and difficulty." },
            { icon: <Zap className="w-6 h-6" />, title: "Live Ranks", desc: "Clear levels faster to dominate the real-time leaderboard." },
          ].map((item, idx) => (
            <Motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx, duration: 0.8 }}
              className="glass-card cyber-corners p-8 md:p-10 group relative"
            >
              <div className="corner-bottom-left" />
              <div className="corner-bottom-right" />
              <div className="absolute top-0 right-0 w-24 h-24 bg-hacker-primary/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="w-14 h-14 bg-hacker-primary/10 rounded-2xl flex items-center justify-center text-hacker-primary mb-8 border border-hacker-primary/20 group-hover:bg-hacker-primary group-hover:text-hacker-dark transition-all duration-500 shadow-glow group-hover:scale-110">
                {item.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-white group-hover:text-hacker-primary transition-colors font-tech uppercase tracking-tight">{item.title}</h3>
              <p className="text-white/40 leading-relaxed text-sm group-hover:text-white/60 transition-colors font-inter">{item.desc}</p>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
