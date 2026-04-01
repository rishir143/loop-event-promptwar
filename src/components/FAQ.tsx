import React, { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, MessageSquare } from "lucide-react";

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
    <section id="faq" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="flex flex-col items-center text-center mb-20">
          <div className="p-3 rounded-2xl bg-hacker-cyan/10 border border-hacker-cyan/20 mb-6 backdrop-blur-md">
            <MessageSquare className="w-6 h-6 text-hacker-cyan" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white">
            Support <span className="text-gradient">Center</span>
          </h2>
          <p className="text-white/40 mt-4 text-lg max-w-2xl">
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
              className="glass-card overflow-hidden group"
            >
              <button
                className="w-full p-8 flex justify-between items-center gap-6 text-left"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <h3 className="text-xl font-bold text-white/90 group-hover:text-hacker-cyan transition-colors">{faq.q}</h3>
                <div className={`p-2 rounded-full transition-all duration-300 ${openIdx === idx ? 'bg-hacker-cyan text-black rotate-180' : 'bg-white/5 text-hacker-cyan group-hover:bg-hacker-cyan/20'}`}>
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
                    <div className="px-8 pb-8 text-white/50 text-lg leading-relaxed border-t border-white/5 pt-6">
                      {faq.a}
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
