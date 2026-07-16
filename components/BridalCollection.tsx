"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const bridalLooks = [
  {
    num: "01",
    title: "The Skincare Prep",
    phrase: "Luminous Beginnings",
    desc: "A 45-minute botanical hydration ritual prepping the canvas for long-lasting dewy skin.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200",
  },
  {
    num: "02",
    title: "The Veil & Silhouette",
    phrase: "Classic Reverie",
    desc: "Seamless blending of neutral highlights and soft contour under pure silk and lace.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200",
  },
  {
    num: "03",
    title: "The Jewelry Accent",
    phrase: "Subtle Radiance",
    desc: "Champagne gold dusting on the collarbones and eyelids matching heirloom accessories.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200",
  },
  {
    num: "04",
    title: "The Destination Walk",
    phrase: "Eternal Elegance",
    desc: "Sweat-proof, humidity-tested finish designed for high sun exposure at European ceremonies.",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200",
  },
];

export default function BridalCollection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });

  // Scroll horizontal translation from 0% to -75% since we have 4 slides
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section id="bridal" ref={containerRef} className="relative h-[350vh] bg-[#F4EFEA]">
      {/* Sticky Screen */}
      <div className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden">
        
        {/* Editorial Titles */}
        <div className="absolute top-16 left-6 z-10 flex flex-col md:top-24 md:left-12">
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#D4A373] mb-2">Bridal Collection</span>
          <h2 className="font-serif text-3xl font-light text-[#222222] md:text-5xl">
            The <span className="italic text-[#E0A996]">Wedding</span> Morning Story
          </h2>
        </div>

        {/* Horizontal Sliding Panel */}
        <motion.div style={{ x }} className="flex h-[75vh] w-[400%] items-center lg:h-[70vh]">
          {bridalLooks.map((look) => (
            <div
              key={look.num}
              className="relative flex h-full w-screen items-center justify-center px-6 sm:px-12 lg:px-24"
            >
              <div className="grid h-full w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
                
                {/* Text Description */}
                <div className="flex flex-col items-start lg:col-span-5 lg:pr-12">
                  <span className="font-serif text-5xl font-light text-[#E0A996]/50 md:text-7xl">{look.num}</span>
                  <span className="font-sans text-[10px] uppercase tracking-widest text-[#D4A373] mt-4 mb-1">{look.phrase}</span>
                  <h3 className="font-serif text-2xl font-light tracking-wide text-[#222222] md:text-4xl">{look.title}</h3>
                  <p className="mt-4 font-sans text-sm leading-relaxed text-[#222222]/70">{look.desc}</p>
                </div>

                {/* Big Editorial Slide Image */}
                <div className="relative h-[45vh] w-full overflow-hidden rounded-sm border border-[#E0A996]/15 bg-[#FAF8F6] p-2 lg:col-span-7 lg:h-full">
                  <div className="h-full w-full overflow-hidden">
                    <img
                      src={look.image}
                      alt={look.title}
                      className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>

              </div>
            </div>
          ))}
        </motion.div>

        {/* Bottom Scroll Line Progress */}
        <div className="absolute bottom-16 left-6 right-6 h-[1.5px] bg-[#222222]/10 md:left-12 md:right-12">
          <motion.div 
            style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
            className="h-full w-full bg-[#E0A996]" 
          />
        </div>
      </div>
    </section>
  );
}
