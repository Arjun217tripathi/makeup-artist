"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const philosophy =
  "Beauty is not about masking; it is about revealing. My craft is a conversation between texture, light, and individual character. Every brushstroke is designed to create an effortless, timeless masterpiece.";

const milestones = [
  { year: "2016", title: "Paris Fashion Week Debut", desc: "Lead makeup artist for luxury prêt-à-porter campaigns." },
  { year: "2019", title: "Vogue Cover Feature", desc: "Collaborated on the signature 'Satin Skin' cover shoot." },
  { year: "2022", title: "Global Masterclass Launch", desc: "Teaching luxury bridal styling in Milan, Tokyo, & New York." },
  { year: "2025", title: "Cannes Film Festival", desc: "Artistry director for celebrity red carpet appearances." },
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const words = philosophy.split(" ");
  const yImage = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section 
      id="about"
      ref={containerRef}
      className="relative flex min-h-screen w-full items-center justify-center bg-[#F4EFEA] px-6 py-24 md:px-12 md:py-32"
    >
      {/* Background Soft Lighting */}
      <div className="absolute inset-0 z-0 light-leak pointer-events-none opacity-50" />

      <div className="relative z-10 flex w-full max-w-7xl flex-col gap-16 lg:flex-row lg:items-start lg:gap-24">
        
        {/* Left Column: Portrait & Timeline */}
        <div className="flex w-full flex-col gap-12 lg:w-1/2">
          {/* Portrait with reveal mask */}
          <div className="relative h-[55vh] w-full overflow-hidden rounded-sm border border-[#E0A996]/15 bg-[#FAF8F6] p-2 sm:h-[65vh]">
            <motion.div
              initial={{ height: "100%" }}
              whileInView={{ height: "0%" }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
              className="absolute bottom-0 left-0 right-0 z-10 bg-[#222222]"
            />
            <div className="h-full w-full overflow-hidden">
              <motion.img
                style={{ y: yImage }}
                src="https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=2070"
                alt="Aurelia - Portrait of the Artist"
                className="h-[125%] w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Timeline Milestones */}
          <div className="flex flex-col gap-6 border-t border-[#222222]/10 pt-8">
            <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#222222]/40">Editorial Journey</span>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {milestones.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className="flex flex-col border-l border-[#E0A996] pl-4"
                >
                  <span className="font-serif text-sm italic text-[#E0A996]">{item.year}</span>
                  <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#222222] mt-1">{item.title}</h4>
                  <p className="font-sans text-xs text-[#222222]/65 mt-1 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Philosophy & Calligraphy Signature */}
        <div className="flex w-full flex-col justify-center lg:w-1/2 lg:pt-12">
          <h2 className="mb-6 font-sans text-xs uppercase tracking-[0.25em] text-[#D4A373]">
            The Artistry Philosophy
          </h2>
          
          <div className="flex flex-wrap font-serif text-2xl font-light leading-relaxed text-[#222222] sm:text-3xl lg:text-4xl">
            {words.map((word, i) => (
              <span key={i} className="mr-1.5 sm:mr-2.5 mt-1 sm:mt-2 overflow-hidden inline-block">
                <motion.span
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.8,
                    delay: i * 0.03,
                    ease: [0.19, 1, 0.22, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-12 flex flex-col gap-4"
          >
            <div className="font-serif text-2xl italic text-[#222222]">Aurelia Laurent</div>
            <div className="font-sans text-xs uppercase tracking-widest text-[#222222]/50">Founder & Principal Artist</div>
            
            {/* Animated Calligraphy Signature SVG */}
            <svg
              className="mt-4 h-16 w-48 text-[#E0A996]"
              viewBox="0 0 200 80"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Calligraphy path representing handwriting for Aurelia */}
              <motion.path
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2.2, ease: "easeInOut", delay: 0.6 }}
                d="M20 50 C 35 20, 45 15, 55 45 C 65 75, 75 75, 80 55 C 85 35, 95 30, 98 48 C 101 65, 108 65, 112 50 C 116 35, 122 35, 126 50 C 130 65, 138 65, 142 45 C 145 25, 155 10, 160 30 C 165 50, 175 60, 185 55"
              />
              <motion.path
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeInOut", delay: 1.8 }}
                d="M45 42 L 155 42"
              />
            </svg>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
