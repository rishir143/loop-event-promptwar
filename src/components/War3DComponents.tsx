import React from "react";
import { motion as Motion } from "framer-motion";
import { Shield, Radar, Box } from "lucide-react";

const items = [
  {
    title: "Threat Grid",
    icon: Shield,
    className: "top-20 left-4 md:left-10 lg:left-20",
    delay: 0.1,
  },
  {
    title: "Signal Radar",
    icon: Radar,
    className: "bottom-24 left-6 md:left-20 lg:left-28",
    delay: 0.25,
  },
  {
    title: "Neural Crate",
    icon: Box,
    className: "top-28 right-4 md:right-12 lg:right-24",
    delay: 0.4,
  },
];

const War3DComponents: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: [0, -10, 0] }}
            transition={{
              opacity: { duration: 0.7, delay: item.delay },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: item.delay },
            }}
            className={`absolute ${item.className} hidden sm:block`}
          >
            <div className="war-panel-3d w-36 md:w-40">
              <div className="war-panel-inner rounded-2xl border border-hacker-cyan/20 bg-black/30 px-4 py-3 backdrop-blur-md">
                <div className="mb-2 flex items-center gap-2 text-hacker-cyan/90">
                  <Icon className="h-4 w-4" />
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em]">
                    {item.title}
                  </span>
                </div>
                <div className="h-1 w-full rounded-full bg-hacker-cyan/20">
                  <Motion.div
                    className="h-full rounded-full bg-hacker-cyan/70"
                    initial={{ width: "20%" }}
                    animate={{ width: ["20%", "78%", "36%"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>
              </div>
            </div>
          </Motion.div>
        );
      })}

      {/* Single compact 3D element for mobile responsiveness */}
      <Motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="absolute bottom-10 right-4 sm:hidden"
      >
        <div className="war-panel-3d w-28 opacity-70">
          <div className="war-panel-inner rounded-xl border border-hacker-cyan/20 bg-black/30 px-3 py-2 backdrop-blur-md">
            <div className="mb-1 flex items-center gap-1.5 text-hacker-cyan/90">
              <Radar className="h-3.5 w-3.5" />
              <span className="text-[9px] font-mono uppercase tracking-[0.18em]">Live Scan</span>
            </div>
            <div className="h-1 w-full rounded-full bg-hacker-cyan/20" />
          </div>
        </div>
      </Motion.div>
    </div>
  );
};

export default War3DComponents;
