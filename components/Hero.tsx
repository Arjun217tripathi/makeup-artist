"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#FAF8F6] px-6 pb-12 pt-28 md:px-12 md:pb-16 md:pt-32">
      {/* Video Background */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        >
          {/* Replace this src with your actual luxury makeup/editorial video URL or local path like '/hero-video.mp4' */}
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-woman-doing-her-daily-makeup-routine-4202-large.mp4"
            type="video/mp4"
          />
        </video>
        {/* Light overlay so the dark text is readable over the video */}
        <div className="absolute inset-0 bg-[#FAF8F6]/70 z-0 pointer-events-none"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 grid w-full flex-grow grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        
        {/* Left Column: Typography Headline */}
        <div className="flex flex-col items-start justify-center lg:col-span-6 xl:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#D4A373]"
          >
            Aurelia Artistry
          </motion.div>
          
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
              className="font-serif text-5xl font-light leading-[1.1] tracking-tight text-[#222222] sm:text-6xl md:text-7xl xl:text-8xl"
            >
              Beauty <br className="hidden sm:block" />
              <span className="italic text-[#E0A996]">Crafted</span> with <br className="hidden sm:block" />
              Elegance.
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1.2 }}
            className="mt-6 max-w-md font-sans text-sm leading-relaxed text-[#222222]/70 md:text-base"
          >
            Vogue-featured Makeup Artist & Creative Director specializing in luxury bridal, high-fashion campaign artistry, and red carpet elegance. Based in London & Paris, available worldwide.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-8 flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6 w-full sm:w-auto"
          >
            <a
              href="#booking"
              className="w-full sm:w-auto text-center rounded-full border border-transparent bg-[#222222] px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#FAF8F6] transition-all duration-300 hover:bg-[#E0A996] hover:text-[#222222]"
              data-cursor="hover"
            >
              Book Consultation
            </a>
            <a
              href="#gallery"
              className="w-full sm:w-auto text-center rounded-full border border-[#222222]/15 bg-transparent px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#222222] transition-colors duration-300 hover:bg-[#222222]/5"
              data-cursor="hover"
            >
              View Work
            </a>
          </motion.div>
        </div>
      </div>

      {/* Hero Bottom: Scroll indicator & detail */}
      <div className="relative z-10 mt-12 flex items-center justify-between border-t border-[#222222]/10 pt-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex items-center gap-4"
        >
          <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#222222]/40">London</span>
          <span className="h-[1px] w-6 bg-[#222222]/15" />
          <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#222222]/40">Paris</span>
          <span className="h-[1px] w-6 bg-[#222222]/15" />
          <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#222222]/40">Milano</span>
        </motion.div>

        <motion.a
          href="#featured"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#222222]/10 text-[#222222]/60 hover:text-[#222222]"
          data-cursor="hover"
        >
          <ArrowDown className="h-4 w-4" />
        </motion.a>
      </div>
    </section>
  );
}
