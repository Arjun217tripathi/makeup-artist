"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Sparkles, BookOpen, Award, ArrowUpRight } from "lucide-react";

const categories = ["All", "Bridal", "Editorial", "Fashion", "Celebrity"];

const projects = [
  {
    id: 1,
    title: "Lake Como Bridal Couture",
    category: "Bridal",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070",
    colSpan: "col-span-12 md:col-span-8",
    story: "Designed a classic, luminous beauty look for Sophia's villa ceremony. Focused on a dewy, high-definition finish that beautifully captured the natural water reflection.",
    products: "Dior Backstage Foundation, Charlotte Tilbury Flawless Filter, Pat McGrath Nude Venus Blush.",
    location: "Villa d'Este, Lake Como, Italy",
    credits: "Photography: Jose Villa | Gown: Galia Lahav",
    tip: "To lock in dewy bridal skin in humid climates, dust micro-fine powder only in the T-zone, keeping cheekbones entirely natural.",
    feedback: "Aurelia made me feel like the most elegant version of myself. The look was weightless and photographed flawlessly.",
  },
  {
    id: 2,
    title: "Vogue Crimson Concept",
    category: "Editorial",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1976",
    colSpan: "col-span-12 md:col-span-4",
    story: "A dramatic visual study of high-contrast graphic eyeliner and deep crimson satin lips, exploring structural shadows for the September cover story.",
    products: "Pat McGrath Labs Mattetrance (Elson), Chanel Stylo Liquid Liner, Dior Backstage Glow Maximizer.",
    location: "Studio L'Olivier, Paris",
    credits: "Photography: Steven Meisel | Styling: Vogue Paris",
    tip: "When executing graphic lines, use a fine angled brush loaded with micellar water to sharpen and clean up edges.",
    feedback: "An extraordinary masterclass in creative vision. Aurelia's understanding of studio lighting is unmatched.",
  },
  {
    id: 3,
    title: "Haute Couture Backstage",
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2069",
    colSpan: "col-span-12 md:col-span-4",
    story: "Created clean, pearl-inspired skin textures with soft rose gradients, balancing architectural minimalism under bright runway spotlights.",
    products: "Chanel Vitalumière Aqua, Dior Rosewood Palette, Hourglass Ambient Lighting Powder.",
    location: "Grand Palais, Paris, France",
    credits: "Photography: Arthur Elgort | Styling: Chanel Couture",
    tip: "Massage a rich botanical oil into the face 10 minutes prior to makeup application to achieve an effortless runway glow.",
    feedback: "Cohesive, stunning, and executed under intense backstage pressure.",
  },
  {
    id: 4,
    title: "Gilded Met Gala Glamour",
    category: "Celebrity",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974",
    colSpan: "col-span-12 md:col-span-8",
    story: "Crafted a luminous gold-leaf eye detail and sculpted bronzed contour for a celebrity guest, matching the Gala's luxurious theme.",
    products: "Tom Ford Shade & Illuminate, Pat McGrath Gold Subversive Palette, Gucci Beauty Satin Gold.",
    location: "Metropolitan Museum of Art, New York",
    credits: "Photography: Annie Leibovitz | Gown: custom Dior",
    tip: "Secure gold leaf flakes using a tiny dot of clear lash adhesive spread thin to avoid cracking.",
    feedback: "Aurelia created a literal work of art. The look was the talk of the red carpet!",
  },
  {
    id: 5,
    title: "Riviera Sun-Kissed Bride",
    category: "Bridal",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974",
    colSpan: "col-span-12 md:col-span-6",
    story: "A romantic, warm look for a coastal sunset wedding, featuring soft peach eyelids, satin lips, and fine gold highlights.",
    products: "Charlotte Tilbury Magic Cream, Dior Face Palette, NARS Orgasm Liquid Blush.",
    location: "Cap-Ferrat, France",
    credits: "Photography: KT Merry | Planner: White Eden Weddings",
    tip: "Layer cream blush under powder blush to create a multi-dimensional flush that survives tears and dancing.",
    feedback: "The makeup was flawless and felt completely like me. It lasted beautifully until the early hours.",
  },
  {
    id: 6,
    title: "Parisian Velvet Campaign",
    category: "Editorial",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1974",
    colSpan: "col-span-12 md:col-span-6",
    story: "A campaign look blending soft velvet-matte skin textures with subtle earth-toned shadow gradients, designed for ambient natural day light.",
    products: "Giorgio Armani Luminous Silk, Fenty Beauty Gloss Bomb, Dior Rosy Glow Blush.",
    location: "Place Vendôme, Paris",
    credits: "Photography: Mario Testino | Model: Elite Paris",
    tip: "Natural overcast light softens skin; focus highlighting on the bridge of the nose and cupid's bow to retain definition.",
    feedback: "Stunning campaign results that elevated our global digital visual standards.",
  },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = projects.filter(
    (project) => activeCategory === "All" || project.category === activeCategory
  );

  return (
    <section id="gallery" className="bg-[#FAF8F6] px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 flex flex-col md:mb-24 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#D4A373] mb-4">Artistry Portfolio</span>
            <h2 className="font-serif text-4xl font-light text-[#222222] sm:text-5xl md:text-7xl">
              Selected <br />
              <span className="italic text-[#E0A996]">Archive</span>
            </h2>
          </div>
          <p className="mt-6 max-w-sm font-sans text-sm leading-relaxed text-[#222222]/65 md:mt-0">
            A curated lookbook of global campaigns, publication covers, and premium wedding transformations.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-12 flex flex-wrap justify-center md:justify-start gap-4 border-b border-[#222222]/10 pb-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`relative font-sans text-xs uppercase tracking-widest px-4 py-2 transition-all duration-300 ${
                activeCategory === category ? "text-[#222222]" : "text-[#222222]/40 hover:text-[#222222]"
              }`}
              data-cursor="hover"
            >
              {category}
              {activeCategory === category && (
                <motion.div
                  layoutId="activeCategoryBorder"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#E0A996]"
                />
              )}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div layout className="grid grid-cols-12 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                onClick={() => setSelectedProject(project)}
                className={`${project.colSpan} group relative h-[50vh] cursor-pointer overflow-hidden rounded-sm border border-[#E0A996]/10 bg-[#F4EFEA] p-2 md:h-[65vh]`}
                data-cursor="hover"
              >
                <div className="relative h-full w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Luxury Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/70 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />
                  
                  {/* Floating category tag */}
                  <div className="absolute left-6 top-6 glass-luxury border border-white/10 px-3 py-1.5 rounded-sm">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-[#222222]">{project.category}</span>
                  </div>

                  {/* Look Title */}
                  <div className="absolute bottom-0 left-0 flex w-full justify-between items-end p-6 md:p-8 text-[#FAF8F6]">
                    <div>
                      <h3 className="font-serif text-2xl font-light tracking-wide md:text-3xl">
                        {project.title}
                      </h3>
                      <span className="font-sans text-[10px] uppercase tracking-widest text-[#FAF8F6]/60 mt-1 block">
                        {project.location}
                      </span>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-all duration-300 group-hover:bg-[#FAF8F6] group-hover:text-[#222222]">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Immersive Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#222222]/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              className="relative max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-sm bg-[#FAF8F6] p-6 shadow-2xl md:p-10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute right-6 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#222222]/10 text-[#222222] transition-colors hover:bg-[#222222] hover:text-[#FAF8F6]"
                data-cursor="hover"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left Column: Big Image */}
                <div className="relative h-[45vh] overflow-hidden rounded-sm bg-[#F4EFEA] lg:col-span-6 lg:h-[70vh]">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                {/* Right Column: Editorial Breakdown */}
                <div className="flex flex-col lg:col-span-6 lg:pl-4">
                  {/* Category Tag */}
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D4A373]">
                    {selectedProject.category} Artistry
                  </span>
                  
                  {/* Title */}
                  <h3 className="mt-2 font-serif text-3xl font-light tracking-tight text-[#222222] md:text-4xl">
                    {selectedProject.title}
                  </h3>

                  {/* Location Info */}
                  <div className="mt-4 flex items-center gap-2 text-[#222222]/60">
                    <MapPin className="h-4 w-4" />
                    <span className="font-sans text-xs uppercase tracking-widest">{selectedProject.location}</span>
                  </div>

                  {/* Story Section */}
                  <div className="mt-6 border-t border-[#222222]/10 pt-6">
                    <div className="flex items-center gap-2 text-[#D4A373] mb-2">
                      <BookOpen className="h-4 w-4" />
                      <span className="font-sans text-[10px] uppercase tracking-wider font-semibold">The Story</span>
                    </div>
                    <p className="font-sans text-sm leading-relaxed text-[#222222]/80">
                      {selectedProject.story}
                    </p>
                  </div>

                  {/* Products Section */}
                  <div className="mt-4 flex flex-col gap-1">
                    <span className="font-sans text-[10px] uppercase tracking-wider font-semibold text-[#222222]/50">Key Products Used</span>
                    <p className="font-serif text-sm italic text-[#222222]">
                      {selectedProject.products}
                    </p>
                  </div>

                  {/* Artist Pro Tip */}
                  <div className="mt-6 rounded-md bg-[#F4EFEA] p-4 border-l-2 border-[#E0A996]">
                    <div className="flex items-center gap-2 text-[#E0A996] mb-1">
                      <Sparkles className="h-4 w-4" />
                      <span className="font-sans text-[10px] uppercase tracking-wider font-semibold">Artist Pro Tip</span>
                    </div>
                    <p className="font-sans text-xs leading-relaxed text-[#222222]/75">
                      {selectedProject.tip}
                    </p>
                  </div>

                  {/* Client Feedback Quote */}
                  <div className="mt-6 border-t border-[#222222]/10 pt-6">
                    <div className="flex items-center gap-2 text-[#D4A373] mb-2">
                      <Award className="h-4 w-4" />
                      <span className="font-sans text-[10px] uppercase tracking-wider font-semibold">Client Review</span>
                    </div>
                    <blockquote className="font-serif text-sm italic text-[#222222]/80 pl-4 border-l border-[#222222]/10">
                      "{selectedProject.feedback}"
                    </blockquote>
                  </div>

                  {/* Photographic Credits */}
                  <div className="mt-auto pt-6 text-[10px] uppercase tracking-widest text-[#222222]/40">
                    {selectedProject.credits}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
