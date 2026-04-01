import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Trophy, Award, Medal } from 'lucide-react';

const Prizes: React.FC = () => {
  const prizePool = [
    {
      place: '2nd Place',
      amount: '₹ 4,000',
      icon: <Award className="w-12 h-12" />,
      color: 'border-white/10 shadow-white/5',
      delay: 0.1
    },
    {
      place: '1st Place',
      amount: '₹ 6,000',
      icon: <Trophy className="w-16 h-16" />,
      color: 'border-hacker-primary/30 shadow-hacker-primary/10 scale-110 z-10',
      delay: 0
    },
    {
      place: '3rd Place',
      amount: 'Memento',
      icon: <Medal className="w-12 h-12" />,
      color: 'border-white/10 shadow-white/5',
      delay: 0.2
    }
  ];

  return (
    <section id="prizes" className="py-32 relative overflow-hidden bg-transparent backdrop-blur-sm">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <Motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-6 tracking-tighter font-tech uppercase"
          >
            Prize <span className="text-gradient">Pool</span>
          </Motion.h2>
          <Motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 max-w-2xl mx-auto text-lg font-inter"
          >
            Cash rewards + certificates for the top operators. Clean clears. Fast clocks. No excuses.
          </Motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-end">
          {prizePool.map((prize, idx) => (
            <Motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: prize.delay, duration: 0.6 }}
              className={`glass-card cyber-corners p-10 text-center flex flex-col items-center border ${prize.color} group relative overflow-hidden`}
            >
              <div className="corner-bottom-left" />
              <div className="corner-bottom-right" />
              
              {prize.place === '1st Place' && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-hacker-primary shadow-[0_0_20px_rgba(0,255,156,0.5)] animate-pulse" />
              )}
              
              <div className="mb-8 p-6 rounded-2xl bg-hacker-primary/10 text-hacker-primary group-hover:bg-hacker-primary group-hover:text-hacker-dark transition-all duration-500 shadow-glow group-hover:scale-110">
                {prize.icon}
              </div>
              <h3 className="text-xl font-bold text-white/50 mb-2 uppercase tracking-[0.2em] font-tech group-hover:text-hacker-primary transition-colors">{prize.place}</h3>
              <p className="text-5xl font-black text-white mb-8 font-tech tracking-tight">{prize.amount}</p>
              
              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-hacker-primary/20 to-transparent mb-8" />
              
              <ul className="text-xs text-white/40 space-y-4 font-mono text-left w-full uppercase tracking-widest">
                <li className="flex items-center gap-3 group/item hover:text-white transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full bg-hacker-primary shadow-glow group-hover/item:scale-125 transition-transform" />
                  Winner Recognition
                </li>
                <li className="flex items-center gap-3 group/item hover:text-white transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full bg-hacker-primary shadow-glow group-hover/item:scale-125 transition-transform" />
                  Certificate
                </li>
                <li className="flex items-center gap-3 group/item hover:text-white transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full bg-hacker-primary shadow-glow group-hover/item:scale-125 transition-transform" />
                  PromptWars Badge
                </li>
              </ul>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Prizes;
