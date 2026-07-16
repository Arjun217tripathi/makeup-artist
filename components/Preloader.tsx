"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Disable scrolling while loading
    document.body.style.overflow = "hidden";

    const duration = 2800; // 2.8 seconds loading phase
    const interval = 20; 
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const currentProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setProgress(currentProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          setLoading(false);
          document.body.style.overflow = "";
        }, 800); // Hold at 100% briefly before fading
      }
    }, interval);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            y: "-4%", 
            transition: { duration: 1.4, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAF8F6] overflow-hidden"
        >
          {/* Animated Noise / Texture */}
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-multiply" 
               style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
          
          {/* Soft Vignette */}
          <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.04)] pointer-events-none" />

          {/* Beauty Powder Particles */}
          <motion.div 
            className="absolute inset-0 overflow-hidden pointer-events-none flex justify-center"
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
          >
             {mounted && [...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full bg-[#D4AF37]"
                  style={{
                    width: Math.random() * 3 + 1 + "px",
                    height: Math.random() * 3 + 1 + "px",
                    left: `${40 + Math.random() * 20}%`,
                    bottom: "-5%",
                    filter: "blur(1px)",
                  }}
                  animate={{ 
                    y: [`0vh`, `-120vh`],
                    opacity: [0, Math.random() * 0.4 + 0.2, 0],
                    x: [0, (Math.random() - 0.5) * 60]
                  }}
                  transition={{
                    duration: Math.random() * 4 + 4,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: "linear"
                  }}
                />
             ))}
          </motion.div>

          <div className="relative z-10 flex flex-col items-center">
            {/* Beauty Brush Stroke */}
            <motion.svg
              width="400"
              height="150"
              viewBox="0 0 400 150"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[55%] -z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.25 }}
              exit={{ opacity: 0, transition: { duration: 0.8 } }}
              transition={{ duration: 1.2, delay: 0.2 }}
            >
               <motion.path 
                 d="M 40 100 Q 120 40 220 70 T 360 50" 
                 fill="none" 
                 stroke="#D4AF37" 
                 strokeWidth="45"
                 strokeLinecap="round"
                 filter="blur(12px)"
                 initial={{ pathLength: 0 }}
                 animate={{ pathLength: 1 }}
                 transition={{ duration: 2.2, ease: [0.45, 0, 0.15, 1], delay: 0.2 }}
               />
            </motion.svg>

            {/* Logo */}
            <motion.h1
              className="font-cormorant text-5xl md:text-7xl lg:text-8xl font-light tracking-widest text-[#222222] uppercase"
              initial={{ opacity: 0, y: 20, filter: "blur(12px)", scale: 1.05 }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
              exit={{ scale: 0.95, opacity: 0, transition: { duration: 1 } }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
            >
              Aurelia
            </motion.h1>
            
            <motion.p
              className="mt-4 text-[10px] md:text-xs tracking-[0.4em] text-[#555] uppercase font-light"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.8 } }}
              transition={{ duration: 1.2, delay: 1.2, ease: "easeOut" }}
            >
              Luxury Makeup Artist
            </motion.p>
            
            {/* Signature SVG */}
            <motion.div 
              className="mt-8 md:mt-12 h-14 w-40 flex items-center justify-center opacity-80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0, transition: { duration: 0.8 } }}
              transition={{ delay: 1.8, duration: 1 }}
            >
              <svg viewBox="0 0 250 80" className="w-full h-full">
                <motion.path
                  d="M20,60 C20,60 30,20 45,25 C60,30 45,60 45,60 C45,60 60,35 70,35 C80,35 80,50 80,50 C80,50 95,25 105,30 C115,35 115,55 115,55 C115,55 130,30 145,30 C160,30 155,50 155,50 C155,50 175,25 190,25 C205,25 210,45 230,40"
                  fill="none"
                  stroke="#222222"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.2, ease: "easeInOut", delay: 1.6 }}
                />
              </svg>
            </motion.div>
            
          </div>
          {/* Percentage Indicator */}
          <motion.div
            className="absolute bottom-12 md:bottom-20 text-[11px] md:text-xs font-light tracking-[0.25em] text-[#666] font-inter tabular-nums"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {progress < 10 ? `0${progress}` : progress}%
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
