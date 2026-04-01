import React, { useEffect, useRef, useState } from 'react';
import Fast3DObjects from './Fast3DObjects';

declare global {
  interface Window {
    VANTA: any;
    THREE: any;
  }
}

const Background: React.FC = () => {
  const vantaRef = useRef<HTMLDivElement>(null);
  const [vantaEffect, setVantaEffect] = useState<any>(null);

  useEffect(() => {
    const loadVanta = () => {
      if (!vantaEffect && window.VANTA && vantaRef.current) {
        // Using NET effect which feels like a mix of particles and connectivity
        setVantaEffect(
          window.VANTA.NET({
            el: vantaRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            scale: 1.0,
            scaleMobile: 1.0,
            color: 0x00ff9c, // Neon green wire
            backgroundColor: 0x000000, // True black base
            points: 20.0,
            maxDistance: 25.0,
            spacing: 15.0,
            showDots: true,
            backgroundAlpha: 0.0 
          })
        );
      }
    };

    if (!window.VANTA) {
      const threeScript = document.createElement('script');
      threeScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js';
      threeScript.onload = () => {
        const vantaScript = document.createElement('script');
        // Loading NET effect as it matches the premium tech feel better
        vantaScript.src = 'https://cdn.jsdelivr.net/npm/vanta/dist/vanta.net.min.js';
        vantaScript.onload = loadVanta;
        document.head.appendChild(vantaScript);
      };
      document.head.appendChild(threeScript);
    } else {
      loadVanta();
    }

    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);

  return (
    <div className="fixed inset-0 -z-10 bg-black">
      {/* Layer 1: Base sketchfab model - very background */}
      <div className="sketchfab-bg absolute inset-0 pointer-events-none opacity-10">
        <iframe
          title="UTRM 3.0 Core"
          frameBorder="0"
          allowFullScreen
          allow="autoplay; fullscreen; xr-spatial-tracking"
          src="https://sketchfab.com/models/6cfdcc02022f404083385b1b2713ff0e/embed?autostart=1&preload=1&ui_infos=0&ui_controls=0&ui_hint=0&ui_stop=0&ui_inspector=0&transparent=1"
          className="h-full w-full"
        />
      </div>

      {/* Layer 2: Network wire background - should be prominently visible now */}
      <div ref={vantaRef} className="absolute inset-0 z-10" />

      {/* Layer 3: Subtle dark overlay to ensure text readability */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[0.5px] pointer-events-none z-20" />
      
      {/* Layer 4: Decorative cyber layers on top */}
      <div className="relative z-30 h-full w-full">
        <Fast3DObjects />
        <div className="absolute inset-0 bg-hacker-primary/[0.01] pointer-events-none" />
        <div className="bg-cyber-grid absolute inset-0 pointer-events-none opacity-[0.05]" />
        <div className="scanline animate-scan-line absolute inset-0 pointer-events-none opacity-[0.1]" />
        
        {/* Dynamic Glow Orbs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-hacker-primary/5 blur-[120px] rounded-full animate-pulse-slow" />
          <div className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] bg-hacker-accent/5 blur-[150px] rounded-full animate-pulse-slow delay-700" />
        </div>

        {/* Edge vignette to keep focus on center content */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_50%,rgba(0,0,0,0.7)_100%)] pointer-events-none" />
        {/* Bottom gradient for smooth transition */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black pointer-events-none" />
      </div>
    </div>
  );
};

export default Background;
