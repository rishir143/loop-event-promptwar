import React, { useRef } from 'react';
import { motion as Motion, useScroll, useTransform } from 'framer-motion';
import { Clock } from 'lucide-react';

const Timeline: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start end', 'end start'],
  });
  const progressTop = useTransform(scrollYProgress, [0, 1], ['4%', '96%']);

  const events = [
    {
      date: 'April 7 | 09:00 AM',
      title: 'Event Kickoff',
      desc: 'PromptWars boot sequence starts. Rules, system access, and objective briefing.',
    },
    {
      date: 'April 7 | 09:30 AM - 01:30 PM',
      title: 'Prompt Challenge',
      desc: 'Live prompt engineering battle through restricted AI levels and hidden targets.',
    },
    {
      date: 'April 7 | 02:00 PM',
      title: 'Prize Ceremony',
      desc: 'Top operators are crowned and rewarded based on levels cleared and completion time.',
    },
  ];

  return (
    <section id="timeline" className="py-32 relative overflow-hidden bg-transparent backdrop-blur-sm">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-24">
          <Motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-3 rounded-2xl bg-hacker-primary/10 border border-hacker-primary/20 mb-6 backdrop-blur-md"
          >
            <Clock className="w-6 h-6 text-hacker-primary" />
          </Motion.div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white font-tech uppercase">
            Event <span className="text-gradient">Timeline</span>
          </h2>
          <p className="text-white/50 mt-4 text-lg max-w-2xl font-inter">
            Mark your calendar. The road to victory is paved with these key milestones.
          </p>
        </div>
        
        <div ref={timelineRef} className="max-w-5xl mx-auto relative">
          {/* Vertical line for desktop */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-hacker-primary/50 via-hacker-primary/10 to-transparent hidden md:block" />
          <Motion.div
            style={{ top: progressTop }}
            className="absolute left-1/2 -translate-x-1/2 hidden md:block w-4 h-4 rounded-full bg-hacker-primary shadow-glow z-20"
          />
          
          {events.map((event, idx) => (
            <Motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className={`relative flex items-center mb-20 last:mb-0 group`}
            >
              {/* Subtle background glow */}
              <div className={`absolute ${idx % 2 === 0 ? 'right-1/2' : 'left-1/2'} w-64 h-64 bg-hacker-primary/5 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none`} />

              {/* Dot on the timeline */}
              <Motion.div
                animate={{ y: [0, -4, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.2 }}
                className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-hacker-primary rounded-full shadow-glow z-10 group-hover:scale-150 transition-transform duration-500"
              />
              
              <div className={`ml-10 md:ml-0 w-full md:w-1/2 ${idx % 2 === 0 ? 'md:pr-20 md:text-right' : 'md:pl-20 md:ml-auto'}`}>
                <div className="glass-card cyber-corners p-8 group-hover:border-hacker-primary/40 transition-all">
                  <div className="corner-bottom-left" />
                  <div className="corner-bottom-right" />
                  <span className="text-hacker-primary font-mono text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block opacity-60 group-hover:opacity-100 transition-opacity">{event.date}</span>
                  <h3 className="text-2xl font-black mb-4 text-white group-hover:text-hacker-primary transition-colors font-tech uppercase tracking-tight group-hover:animate-glitch-skew">{event.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed font-inter group-hover:text-white/60 transition-colors">{event.desc}</p>
                </div>
              </div>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
