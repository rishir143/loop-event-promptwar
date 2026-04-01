import React, { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageSquare } from "lucide-react";

const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs = [
    {
      q: "Who can participate in PromptWars?",
      a: "Any student with a sharp mind and faster fingers. If you can think in prompts, you can compete."
    },
    {
      q: "Do I need to know coding to win?",
      a: "No. This is a prompt engineering + logic battle. Creativity and adversarial thinking beat brute-force coding."
    },
    {
      q: "Is it solo or team-based?",
      a: "Solo only. No collaboration. Your prompts, your decisions, your rank."
    },
    {
      q: "What exactly happens in the levels?",
      a: "Each level gives you a restricted AI and a hidden objective. You score by bypassing constraints and extracting the target info."
    },
    {
      q: "What are the rules I must follow?",
      a: "No external help, no collaboration, no pre-built jailbreak scripts. Fair play is mandatory—violations mean instant disqualification."
    },
    {
      q: "How is scoring calculated?",
      a: "Higher level cleared ranks higher. Time is the tie-breaker. If still tied, earliest completion timestamp wins."
    }
  ];

  return (
    <section id="faq" className="py-32 relative overflow-hidden bg-transparent backdrop-blur-sm">
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="flex flex-col items-center text-center mb-20">
          <Motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-3 rounded-2xl bg-hacker-primary/10 border border-hacker-primary/20 mb-6 backdrop-blur-md"
          >
            <MessageSquare className="w-6 h-6 text-hacker-primary" />
          </Motion.div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white font-tech uppercase">
            Support <span className="text-gradient">Center</span>
          </h2>
          <p className="text-white/50 mt-4 text-lg max-w-2xl font-inter">
            Everything you need to know before you attack the sandbox.
          </p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <Motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`glass-card overflow-hidden group border-l-4 transition-all duration-300 ${openIdx === idx ? 'border-l-hacker-primary bg-hacker-primary/5' : 'border-l-transparent'}`}
            >
              <button
                className="w-full p-6 md:p-8 flex justify-between items-center gap-6 text-left relative"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <div className="flex items-center gap-4">
                  <span className="text-hacker-primary/30 font-mono text-xs hidden sm:block">[{idx + 1 < 10 ? `0${idx + 1}` : idx + 1}]</span>
                  <h3 className={`text-lg md:text-xl font-bold transition-colors font-tech uppercase tracking-tight ${openIdx === idx ? 'text-hacker-primary' : 'text-white group-hover:text-hacker-primary'}`}>{faq.q}</h3>
                </div>
                <div className={`p-2 rounded-xl transition-all duration-300 border ${openIdx === idx ? 'bg-hacker-primary text-hacker-dark border-hacker-primary rotate-180 shadow-glow' : 'bg-white/5 text-hacker-primary border-hacker-primary/20 group-hover:bg-hacker-primary/10'}`}>
                  <ChevronDown className="w-5 h-5" />
                </div>
              </button>
              <AnimatePresence>
                {openIdx === idx && (
                  <Motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="px-6 pb-6 md:px-8 md:pb-8 text-white/60 text-base md:text-lg leading-relaxed border-t border-hacker-primary/10 pt-6 font-inter relative">
                      <div className="absolute top-6 left-8 w-1 h-full bg-hacker-primary/10 hidden sm:block" />
                      <div className="sm:pl-6 flex flex-col gap-4">
                        <div className="flex items-center gap-2 text-[10px] text-hacker-primary/40 font-mono uppercase tracking-widest">
                          <span className="w-2 h-2 rounded-full bg-hacker-primary animate-pulse" />
                          Authorized Response
                        </div>
                        <p>{faq.a}</p>
                      </div>
                    </div>
                  </Motion.div>
                )}
              </AnimatePresence>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
