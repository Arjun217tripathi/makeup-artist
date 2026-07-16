"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function EditorialWork() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax offsets for different items in the spread
  const yLeft = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const yRight = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const yCenter = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <section ref={containerRef} className="relative overflow-hidden bg-[#FAF8F6] px-6 py-24 md:px-12 md:py-32">
      {/* Background Soft Lighting */}
      <div className="absolute inset-0 z-0 light-leak pointer-events-none opacity-40" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-20 flex flex-col items-start">
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#D4A373] mb-4">Creative Direction</span>
          <h2 className="font-serif text-5xl font-light leading-[1.1] text-[#222222] sm:text-6xl md:text-8xl">
            Editorial <br />
            <span className="italic text-[#E0A996]">& High Fashion</span>
          </h2>
        </div>

        {/* Magazine Grid Layout */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
          
          {/* Left Block: Image and Text */}
          <div className="flex flex-col items-start lg:col-span-4">
            <motion.div
              style={{ y: yLeft }}
              className="relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-[#E0A996]/15 bg-[#F4EFEA] p-2"
            >
              <img
                src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000"
                alt="Avant Garde Makeup Look"
                className="h-full w-full object-cover object-center"
              />
            </motion.div>
            <div className="mt-8">
              <span className="font-serif text-xs italic text-[#E0A996]">Spread 01 — Crimson Avant-Garde</span>
              <h4 className="font-serif text-2xl font-light text-[#222222] mt-2">Daring Geometries</h4>
              <p className="mt-3 font-sans text-xs leading-relaxed text-[#222222]/65">
                Exploring high-contrast facial architecture using heavy graphic sweeps and bold pigment saturation. Designed for raw studio capture and cover presentation.
              </p>
            </div>
          </div>

          {/* Center Column: Big Text Overlay */}
          <div className="flex flex-col justify-center items-center text-center lg:col-span-4 lg:px-4">
            <motion.div 
              style={{ y: yCenter }}
              className="flex flex-col items-center border-y border-[#222222]/10 py-12"
            >
              <span className="font-serif text-lg italic text-[#D4A373] mb-4">Vogue, Harper's, Elle</span>
              <p className="font-serif text-2xl font-light leading-relaxed text-[#222222] sm:text-3xl">
                "A couture approach to cosmetics, where the human face becomes an interactive canvas of light."
              </p>
              <span className="font-sans text-[10px] uppercase tracking-widest text-[#222222]/40 mt-6">Cannes Director Review</span>
            </motion.div>
          </div>

          {/* Right Block: Parallax Overlapping Image */}
          <div className="flex flex-col items-start lg:col-span-4 lg:pt-20">
            <motion.div
              style={{ y: yRight }}
              className="relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-[#E0A996]/15 bg-[#F4EFEA] p-2"
            >
              <img
                src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1000"
                alt="Satin Skin Geometry"
                className="h-full w-full object-cover object-center"
              />
            </motion.div>
            <div className="mt-8">
              <span className="font-serif text-xs italic text-[#E0A996]">Spread 02 — Satin Geometry</span>
              <h4 className="font-serif text-2xl font-light text-[#222222] mt-2">Dewy Sculptures</h4>
              <p className="mt-3 font-sans text-xs leading-relaxed text-[#222222]/65">
                Focusing on micro-blended highlights and velvet shadows that accentuate cheekbones under dynamic runway spotlights. Minimalist structure, maximum impact.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
