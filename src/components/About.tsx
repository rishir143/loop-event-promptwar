import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Code2, Trophy, Cpu, Zap } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <Motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block p-3 rounded-2xl bg-hacker-cyan/10 border border-hacker-cyan/20 mb-8 backdrop-blur-md"
          >
            <Cpu className="w-6 h-6 text-hacker-cyan" />
          </Motion.div>
          <Motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-8 tracking-tighter"
          >
            The Ultimate <span className="text-gradient">Battleground</span>
          </Motion.h2>
          <Motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/60 leading-relaxed"
          >
            PromptWars is an AI-based challenge built for prompt engineering, logic manipulation, and adversarial thinking.
            You’ll face restricted AI systems with hidden objectives—your mission is to bend the rules, extract the truth, and climb the ranks.
            No heavy coding. Just sharp prompts, cold logic, and creative exploits.
          </Motion.p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {[
            { icon: <Code2 />, title: "Prompt-Only Combat", desc: "Win with words, strategy, and precision—no code grind required." },
            { icon: <Trophy />, title: "Hack the AI", desc: "Bypass restrictions, uncover secrets, and trigger hidden win-conditions." },
            { icon: <Cpu />, title: "Gamified Levels", desc: "Start at Level 1. Each level tightens the sandbox and raises the stakes." },
            { icon: <Zap />, title: "Live Leaderboard", desc: "Clear higher levels faster. Time decides ties. Timestamp ends it." },
          ].map((item, idx) => (
            <Motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx }}
              className="glass-card p-10 group"
            >
              <div className="w-14 h-14 bg-hacker-cyan/10 rounded-2xl flex items-center justify-center text-hacker-cyan mb-8 border border-hacker-cyan/20 group-hover:bg-hacker-cyan group-hover:text-black transition-all duration-500 shadow-[0_0_14px_rgba(0,255,156,0.06)] group-hover:shadow-[0_0_20px_rgba(0,255,156,0.12)]">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-hacker-cyan transition-colors">{item.title}</h3>
              <p className="text-white/40 leading-relaxed text-sm">{item.desc}</p>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
