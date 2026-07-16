"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function FeaturedWork() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Scale the image container from 80% to 100% of its defined max size
  const scale = useTransform(scrollYProgress, [0, 0.45], [0.8, 1]);
  // Border radius reduces slightly but maintains curves when expanded
  const borderRadius = useTransform(scrollYProgress, [0, 0.45], ["24px", "16px"]);
  
  // Text parallax and opacity
  const textY = useTransform(scrollYProgress, [0.35, 0.6, 0.85, 1], [100, 0, 0, -50]);
  const textOpacity = useTransform(scrollYProgress, [0.35, 0.6, 0.85, 1], [0, 1, 1, 0]);
  
  // Title opacity (fades out as image scales up)
  const titleOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  return (
    <section id="featured" ref={containerRef} className="relative h-[220vh] bg-[#FAF8F6]">
      {/* Sticky Container */}
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden">
        
        {/* Editorial Subtitle */}
        <motion.div 
          style={{ opacity: titleOpacity }}
          className="absolute top-16 z-10 flex flex-col items-center gap-2 font-sans text-xs uppercase tracking-[0.25em] text-[#222222]/50 md:top-24"
        >
          <span>Featured Masterpiece</span>
          <span className="h-[1px] w-12 bg-[#E0A996]" />
        </motion.div>

        {/* Expanding Image Frame */}
        <motion.div
          style={{
            scale,
            borderRadius,
          }}
          className="relative h-[97vh] w-[97vw] overflow-hidden border border-[#E0A996]/15 bg-[#F4EFEA]"
        >
          <img
            src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=2070"
            alt="Vogue Editorial Cover Model"
            className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
          />
          {/* Subtle light grading layer */}
          <div className="absolute inset-0 bg-[#222222]/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/70 via-transparent to-transparent opacity-80" />
        </motion.div>

        {/* Campaign Info Cards overlaying */}
        <motion.div
          style={{
            y: textY,
            opacity: textOpacity,
          }}
          className="absolute bottom-16 left-6 z-20 flex w-[calc(100%-3rem)] flex-col justify-between gap-6 md:bottom-24 md:left-12 md:w-[calc(100%-6rem)] md:flex-row md:items-end"
        >
          <div className="flex flex-col text-[#FAF8F6]">
            <span className="font-sans text-xs uppercase tracking-widest text-[#E0A996] mb-2">Campaign Cover Look</span>
            <h3 className="font-serif text-4xl font-light tracking-tight sm:text-5xl md:text-6xl">
              Ethereal Radiance
            </h3>
            <p className="mt-4 max-w-lg font-sans text-sm leading-relaxed text-[#FAF8F6]/80 md:text-base">
              A high-fashion collaboration for the Dior Beauty Spring Campaign. We designed a signature "Glass Skin" finish paired with bold, minimalist graphic eyelids, bringing modern editorial contrast.
            </p>
          </div>
          
          <div className="flex flex-col items-start gap-4">
            {/* Look Details Tag */}
            <div className="rounded-md glass-dark px-5 py-4 text-left border border-white/10 hidden sm:block">
              <span className="font-serif text-xs italic text-[#FAF8F6]">Products: Pat McGrath Skin Fetish, Dior Glow</span>
              <div className="text-[10px] text-[#FAF8F6]/50 uppercase tracking-widest mt-1">Liner: Chanel Intense Noir</div>
            </div>
            
            <a 
              href="#gallery"
              className="group flex items-center gap-4 text-xs font-semibold uppercase tracking-widest text-[#FAF8F6] hover:text-[#E0A996] transition-colors"
              data-cursor="hover"
            >
              <span>View Campaign Gallery</span>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-all duration-300 group-hover:bg-[#FAF8F6] group-hover:text-[#222222] group-hover:border-transparent">
                <ArrowRight className="h-4 w-4" />
              </div>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
