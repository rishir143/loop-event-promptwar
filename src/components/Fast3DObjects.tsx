import React from "react";
import { motion as Motion } from "framer-motion";

const objects = [
  { size: 130, top: "12%", startX: "-18%", endX: "118%", duration: 2.8, delay: 0 },
  { size: 96, top: "38%", startX: "115%", endX: "-22%", duration: 2.4, delay: 0.6 },
  { size: 110, top: "68%", startX: "-16%", endX: "120%", duration: 2.6, delay: 1.1 },
];

const Fast3DObjects: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {objects.map((obj, idx) => (
        <Motion.div
          key={idx}
          className="absolute hidden md:block"
          style={{ top: obj.top }}
          initial={{ x: obj.startX, rotateY: 0, rotateX: 0, opacity: 0 }}
          animate={{
            x: [obj.startX, obj.endX],
            rotateY: [0, 250, 360],
            rotateX: [0, 140, 300],
            opacity: [0, 0.22, 0.22, 0],
          }}
          transition={{
            duration: obj.duration,
            delay: obj.delay,
            repeat: Infinity,
            ease: "linear",
            repeatDelay: 0.8,
          }}
        >
          <div
            className="fast-3d-object"
            style={{
              width: `${obj.size}px`,
              height: `${obj.size}px`,
            }}
          />
        </Motion.div>
      ))}
    </div>
  );
};

export default Fast3DObjects;
