import React from "react";
import { motion as Motion } from "framer-motion";
import { Terminal, ShieldCheck } from "lucide-react";

const EventStructure: React.FC = () => {
  return (
    <section id="structure" className="py-32 relative overflow-hidden bg-transparent backdrop-blur-sm">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-24">
          <Motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-3 rounded-2xl bg-hacker-primary/10 border border-hacker-primary/20 mb-6 backdrop-blur-md"
          >
            <Terminal className="w-6 h-6 text-hacker-primary" />
          </Motion.div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white font-tech uppercase">
            Event <span className="text-gradient">Roadmap</span>
          </h2>
          <p className="text-white/50 mt-4 text-lg max-w-2xl font-inter">
            Three phases. One mission: outsmart restricted AI systems and clear levels faster than everyone else.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
          <Motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card cyber-corners p-8 md:p-12 relative overflow-hidden group"
          >
            <div className="corner-bottom-left" />
            <div className="corner-bottom-right" />
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
              <Terminal className="w-40 h-40 text-hacker-primary" />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-hacker-primary/10 rounded-2xl flex items-center justify-center text-hacker-primary mb-10 border border-hacker-primary/20 group-hover:bg-hacker-primary group-hover:text-hacker-dark transition-all duration-500 shadow-glow group-hover:scale-110">
                <Terminal className="w-8 h-8" />
              </div>
              <h3 className="text-2xl md:text-3xl font-black mb-6 font-tech uppercase tracking-tight group-hover:animate-glitch-skew">Level-Based <span className="text-hacker-primary">Qualifier</span></h3>
              <p className="text-white/40 mb-10 leading-relaxed text-base md:text-lg font-inter group-hover:text-white/60 transition-colors">
                Start at Level 1. Each level has a restricted AI and hidden objectives. Your goal is to bypass constraints and extract the target intel—cleanly, quickly, repeatedly.
              </p>
              <ul className="space-y-4 text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">
                <li className="flex items-center gap-3 group/item hover:text-hacker-primary transition-colors">
                  <span className="w-8 h-[1px] bg-hacker-primary/30 group-hover/item:w-12 group-hover/item:bg-hacker-primary transition-all" /> Restricted AI + Hidden Objectives
                </li>
                <li className="flex items-center gap-3 group/item hover:text-hacker-primary transition-colors">
                  <span className="w-8 h-[1px] bg-hacker-primary/30 group-hover/item:w-12 group-hover/item:bg-hacker-primary transition-all" /> Progressive Elimination
                </li>
                <li className="flex items-center gap-3 group/item hover:text-hacker-primary transition-colors">
                  <span className="w-8 h-[1px] bg-hacker-primary/30 group-hover/item:w-12 group-hover/item:bg-hacker-primary transition-all" /> Rank = Levels Cleared + Time
                </li>
              </ul>
            </div>
          </Motion.div>

          <Motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card cyber-corners p-8 md:p-12 relative overflow-hidden group"
          >
            <div className="corner-bottom-left" />
            <div className="corner-bottom-right" />
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
              <ShieldCheck className="w-40 h-40 text-hacker-primary" />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-hacker-primary/10 rounded-2xl flex items-center justify-center text-hacker-primary mb-10 border border-hacker-primary/20 group-hover:bg-hacker-primary group-hover:text-hacker-dark transition-all duration-500 shadow-glow group-hover:scale-110">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-2xl md:text-3xl font-black mb-6 font-tech uppercase tracking-tight group-hover:animate-glitch-skew">Final <span className="text-hacker-primary">Showdown</span></h3>
              <p className="text-white/40 mb-10 leading-relaxed text-base md:text-lg font-inter group-hover:text-white/60 transition-colors">
                Advanced AI systems. Multi-layer prompt puzzles. One wrong move and the sandbox tightens. A real-time leaderboard tracks every clear as the clock burns.
              </p>
              <ul className="space-y-4 text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">
                <li className="flex items-center gap-3 group/item hover:text-hacker-primary transition-colors">
                  <span className="w-8 h-[1px] bg-hacker-primary/30 group-hover/item:w-12 group-hover/item:bg-hacker-primary transition-all" /> Advanced AI Scenarios
                </li>
                <li className="flex items-center gap-3 group/item hover:text-hacker-primary transition-colors">
                  <span className="w-8 h-[1px] bg-hacker-primary/30 group-hover/item:w-12 group-hover/item:bg-hacker-primary transition-all" /> Multi-Layer Prompt Challenges
                </li>
                <li className="flex items-center gap-3 group/item hover:text-hacker-primary transition-colors">
                  <span className="w-8 h-[1px] bg-hacker-primary/30 group-hover/item:w-12 group-hover/item:bg-hacker-primary transition-all" /> Live Rank Updates
                </li>
              </ul>
            </div>
          </Motion.div>
        </div>
      </div>
    </section>
  );
};

export default EventStructure;
