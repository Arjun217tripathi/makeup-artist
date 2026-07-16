"use client";

import { motion } from "framer-motion";
import { Heart, MessageCircle } from "lucide-react";

const stats = [
  { value: "124K", label: "FOLLOWERS" },
  { value: "50+", label: "FASHION LABELS" },
  { value: "140+", label: "VOGUE MENTIONS" },
];

const feed = [
  {
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400",
    likes: "4.8k",
    comments: "152",
  },
  {
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400",
    likes: "3.2k",
    comments: "84",
  },
  {
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=400",
    likes: "6.1k",
    comments: "210",
  },
  {
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=400",
    likes: "5.4k",
    comments: "196",
  },
];

export default function InstagramShowcase() {
  return (
    <section className="relative bg-[#FAF8F6] px-6 py-24 md:px-12 md:py-32">
      {/* Background Soft Glow */}
      <div className="absolute inset-0 z-0 light-leak pointer-events-none opacity-40" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Top metrics dashboard */}
        <div className="mb-16 flex flex-col items-center justify-between gap-12 border-b border-[#222222]/10 pb-12 lg:flex-row">
          <div className="text-center lg:text-left">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#D4A373] mb-4 block">Visual Diary</span>
            <h2 className="font-serif text-3xl font-light text-[#222222] sm:text-5xl">
              Curated <span className="italic text-[#E0A996]">Instagram</span> Feed
            </h2>
          </div>
          
          {/* Stats indicators */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center text-center lg:items-start lg:text-left">
                <span className="font-serif text-3xl font-light text-[#222222] md:text-4xl">{stat.value}</span>
                <span className="font-sans text-[9px] uppercase tracking-widest text-[#222222]/50 mt-1">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Grid feed */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {feed.map((post, idx) => (
            <motion.a
              key={idx}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.08 }}
              className="group relative aspect-square overflow-hidden rounded-sm border border-[#E0A996]/15 bg-[#F4EFEA]"
              data-cursor="hover"
            >
              <img
                src={post.image}
                alt="Instagram post grid entry"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Cover overlay on hover */}
              <div className="absolute inset-0 flex items-center justify-center bg-[#222222]/60 opacity-0 backdrop-blur-xs transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex flex-col items-center gap-3 text-white">
                  <svg
                    className="h-6 w-6 text-[#E8D8C8] mb-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  <div className="flex gap-4 text-sm font-sans">
                    <span className="flex items-center gap-1">
                      <Heart className="h-4 w-4 fill-white stroke-none" />
                      {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4 fill-white stroke-none" />
                      {post.comments}
                    </span>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
