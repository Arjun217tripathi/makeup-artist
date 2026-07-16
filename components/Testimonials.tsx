"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Aurelia's vision completely transformed our cover concept. She doesn't just apply makeup; she understands how light, glass skin, and camera lenses interact. The results are simply breathtaking.",
    name: "Alexandra Thorne",
    role: "Senior Fashion Editor, Vogue",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300",
  },
  {
    quote: "For my destination wedding in Cap-Ferrat, Aurelia designed a dewy, elegant look that felt utterly natural and weightless. It survived the summer humidity and stayed flawless until the sunrise.",
    name: "Princess Sophia de Borbón",
    role: "Cap-Ferrat Bride",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300",
  },
  {
    quote: "I have worked with the world's top artists, and Aurelia stands out. Her brushwork is incredibly precise, and her calm backstage presence is a true luxury in itself.",
    name: "Natalia Vodianova",
    role: "Supermodel & Campaign Muse",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=300",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[index];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.19, 1, 0.22, 1] as const,
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
      transition: {
        duration: 0.4,
        ease: [0.19, 1, 0.22, 1] as const,
      },
    }),
  };

  return (
    <section id="testimonials" className="relative bg-[#FAF8F6] px-6 py-24 md:px-12 md:py-32 overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute inset-0 z-0 light-leak pointer-events-none opacity-40" />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-16 flex flex-col items-center text-center md:mb-20">
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#D4A373] mb-4">Client Stories</span>
          <h2 className="font-serif text-3xl font-light text-[#222222] sm:text-5xl">
            Words of <span className="italic text-[#E0A996]">Admiration</span>
          </h2>
        </div>

        {/* Testimonial Box */}
        <div className="relative flex flex-col items-center text-center min-h-[40vh] md:min-h-[30vh]">
          {/* Quote Icon Background */}
          <div className="absolute top-0 text-[#E0A996]/10 pointer-events-none">
            <Quote className="h-24 w-24" />
          </div>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="flex flex-col items-center z-10 w-full"
            >
              {/* Star Rating */}
              <div className="flex gap-1.5 mb-8 text-[#D4A373]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4.5 w-4.5 fill-[#D4A373] stroke-none" />
                ))}
              </div>

              {/* Quote Text */}
              <blockquote className="font-serif text-xl font-light leading-relaxed text-[#222222] sm:text-2xl md:text-3xl max-w-3xl">
                "{current.quote}"
              </blockquote>

              {/* Client Profile */}
              <div className="mt-8 flex items-center gap-4 text-left">
                <img
                  src={current.image}
                  alt={current.name}
                  className="h-14 w-14 rounded-full object-cover border border-[#E0A996]/20 bg-[#F4EFEA] p-0.5"
                />
                <div className="flex flex-col">
                  <cite className="font-serif text-lg font-medium not-italic text-[#222222]">{current.name}</cite>
                  <span className="font-sans text-[10px] uppercase tracking-widest text-[#222222]/50 mt-0.5">{current.role}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Controls */}
        <div className="mt-12 flex justify-center gap-6">
          <button
            onClick={handlePrev}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#222222]/10 bg-transparent text-[#222222] transition-all duration-300 hover:border-[#E0A996] hover:bg-[#E0A996]/10"
            aria-label="Previous Testimonial"
            data-cursor="hover"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={handleNext}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#222222]/10 bg-transparent text-[#222222] transition-all duration-300 hover:border-[#E0A996] hover:bg-[#E0A996]/10"
            aria-label="Next Testimonial"
            data-cursor="hover"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
