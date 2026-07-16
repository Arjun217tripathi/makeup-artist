"use client";

import { motion } from "framer-motion";
import { Sparkles, Eye, Camera, Star, Wind, Plane, Crown } from "lucide-react";

const services = [
  {
    icon: Crown,
    title: "Bridal Masterpiece",
    desc: "Bespoke bridal styling tailored to highlight your organic grace, combining HD glow and luxury longevity for your milestone moment.",
  },
  {
    icon: Eye,
    title: "Editorial & Campaign",
    desc: "Avant-garde and couture-focused concepts for high-fashion catalogs, cosmetics brands, and publication covers.",
  },
  {
    icon: Camera,
    title: "Runway & Fashion Shows",
    desc: "High-end, cohesive backstage direction managing speed and artistic alignment under standard runway lighting.",
  },
  {
    icon: Star,
    title: "Celebrity & Red Carpet",
    desc: "Red-carpet-ready glamour focusing on flawless camera presence, photography styling, and paparazzi durability.",
  },
  {
    icon: Wind,
    title: "HD & Airbrush Artistry",
    desc: "Precision airbrush layers and high-definition formulations providing a seamless micro-fine filter finish.",
  },
  {
    icon: Plane,
    title: "Destination Weddings",
    desc: "Global on-location bridal concierge services, adapting cosmetic formulations to different climates and conditions.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-[#FAF8F6] px-6 py-24 md:px-12 md:py-32">
      {/* Background visual light leaks */}
      <div className="absolute inset-0 z-0 light-leak pointer-events-none opacity-40" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 flex flex-col md:mb-24 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col">
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#D4A373] mb-4">Artistic Offerings</span>
            <h2 className="font-serif text-4xl font-light leading-tight text-[#222222] sm:text-5xl md:text-7xl">
              Signature <br />
              <span className="italic text-[#E0A996]">Artistry</span> Styles
            </h2>
          </div>
          <p className="mt-6 max-w-md font-sans text-sm leading-relaxed text-[#222222]/65 md:mt-0">
            Handcrafted cosmetic designs engineered with high-performance formulas, balancing fashion-forward trends with timeless classic aesthetics.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-xl bg-white p-8 border border-[#E0A996]/10 shadow-sm transition-all duration-500 hover:shadow-xl hover:border-[#E0A996]/30"
                data-cursor="hover"
              >
                {/* Gold glowing radial light on hover */}
                <div className="absolute -right-24 -top-24 h-48 w-48 rounded-full bg-[#E8D8C8]/15 opacity-0 transition-opacity duration-700 group-hover:opacity-100 filter blur-2xl" />

                {/* Service Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F4EFEA] text-[#E0A996] transition-colors duration-500 group-hover:bg-[#E0A996] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>

                {/* Title */}
                <h3 className="mt-8 font-serif text-xl font-medium tracking-wide text-[#222222] transition-colors duration-500 group-hover:text-[#D4A373]">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-4 font-sans text-xs leading-relaxed text-[#222222]/65">
                  {service.desc}
                </p>

                {/* Premium bottom gold line hover indicator */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#E0A996] to-[#D4A373] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
