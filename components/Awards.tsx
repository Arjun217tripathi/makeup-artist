"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const stats = [
  { label: "YEARS EXP", value: 12, suffix: "+" },
  { label: "BRIDAL LOOKS", value: 300, suffix: "+" },
  { label: "EDITORIAL COVERS", value: 45, suffix: "" },
  { label: "AWARDS & HONORS", value: 18, suffix: "" },
];

const recognitions = [
  { title: "Best Bridal Makeup Artist", host: "Elle Beauty Awards", year: "2025" },
  { title: "Outstanding Fashion Contribution", host: "Vogue Beauty Honors", year: "2024" },
  { title: "Creative Artistry of the Year", host: "Paris Fashion Awards", year: "2023" },
  { title: "Top Global Beauty Innovator", host: "Harper's Bazaar", year: "2022" },
];

const Counter = ({ value, suffix }: { value: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const incrementTime = Math.abs(Math.floor(duration / end));

      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, incrementTime);
    }
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

export default function Awards() {
  return (
    <section id="awards" className="bg-[#F4EFEA] px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
          
          {/* Left Column: Stats counters */}
          <div className="flex flex-col justify-center">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#D4A373] mb-4">By The Numbers</span>
            <h2 className="font-serif text-3xl font-light text-[#222222] sm:text-5xl md:text-6xl mb-12">
              Artistry <br className="hidden md:block" />
              <span className="italic text-[#E0A996]">Impact</span>
            </h2>
            <div className="grid grid-cols-2 gap-y-12 gap-x-8">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col border-t border-[#222222]/10 pt-4">
                  <div className="font-serif text-5xl text-[#222222] md:text-6xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-2 font-sans text-[10px] uppercase tracking-widest text-[#222222]/50">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Recognitions list */}
          <div className="flex flex-col">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#D4A373] mb-4">Selected Press</span>
            <h2 className="font-serif text-3xl font-light text-[#222222] sm:text-5xl md:text-6xl mb-12">
              Recognitions
            </h2>
            <div className="flex flex-col gap-4">
              {recognitions.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className="group relative flex items-center justify-between overflow-hidden rounded-lg border border-[#E0A996]/15 bg-white/40 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-white"
                  data-cursor="hover"
                >
                  <div className="flex flex-col z-10">
                    <div className="font-serif text-lg text-[#222222] group-hover:text-[#D4A373] transition-colors">
                      {item.title}
                    </div>
                    <div className="font-sans text-xs text-[#222222]/60 mt-1">
                      {item.host}
                    </div>
                  </div>
                  <div className="z-10 font-serif text-md italic text-[#E0A996]">
                    {item.year}
                  </div>
                  
                  {/* Subtle Glow on Hover */}
                  <div className="absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-10 bg-[radial-gradient(circle_at_center,_#E0A996_0%,_transparent_60%)] pointer-events-none" />
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
