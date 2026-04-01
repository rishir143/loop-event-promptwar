import React from "react";
import { motion as Motion } from "framer-motion";

const bootLines = [
  "INITIALIZING PROMPTWARS CORE...",
  "CHECKING SECURE CHANNELS...",
  "LOADING NEURAL SANDBOX...",
  "ARMING CHALLENGE NODES...",
];

const HackerBootLoader: React.FC = () => {
  return (
    <Motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-[#061A14]"
    >
      <div className="w-[90%] max-w-2xl rounded-2xl border border-[#00FF9C]/20 bg-black/55 p-6 md:p-8 backdrop-blur-xl">
        <p className="mb-5 text-xs font-mono uppercase tracking-[0.35em] text-[#00FF9C]/85">
          PromptWars Boot Sequence
        </p>

        <div className="mb-6 space-y-2">
          {bootLines.map((line, idx) => (
            <Motion.p
              key={line}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: [0, 1, 1], x: 0 }}
              transition={{ duration: 0.7, delay: idx * 0.28 }}
              className="font-mono text-[11px] md:text-xs tracking-[0.16em] text-[#E6F1EF]/70"
            >
              &gt; {line}
            </Motion.p>
          ))}
        </div>

        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
          <Motion.div
            className="h-full bg-[#00FF9C]"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.2, ease: "easeInOut" }}
          />
        </div>
      </div>
    </Motion.div>
  );
};

export default HackerBootLoader;
