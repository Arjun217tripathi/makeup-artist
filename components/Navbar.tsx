"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import DiscountModal from "./DiscountModal";

const links = [
  { name: "About the Artist", href: "#about", image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=1920&auto=format&fit=crop" },
  { name: "Featured Look", href: "#featured", image: "https://images.unsplash.com/photo-1512496015851-a1dc8a474fb8?q=80&w=1920&auto=format&fit=crop" },
  { name: "Signature Services", href: "#services", image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=1920&auto=format&fit=crop" },
  { name: "Gallery", href: "#gallery", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1920&auto=format&fit=crop" },
  { name: "Bridal Collection", href: "#bridal", image: "https://images.unsplash.com/photo-1596541620092-2598379c6b75?q=80&w=1920&auto=format&fit=crop" },

];

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Determine background blur state
      if (currentScrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Hide or show navbar based on scroll direction
      if (currentScrollY > lastScrollY.current && currentScrollY > 150) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  };

  return (
    <>
      <motion.nav
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${scrolled ? "glass-luxury border-b border-[#FAF8F6]/10 py-4 shadow-sm" : "bg-transparent py-6"
          }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12 relative">
          {/* Left: Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="group flex items-center gap-3 rounded-full border border-[#5f4c47] bg-transparent px-6 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#5f4c47] backdrop-blur-md transition-all duration-300 hover:bg-[#e9c6ba] hover:border-[#e9c6ba] hover:text-[#5f4c47] z-10"
            aria-label="Toggle Menu"
            data-cursor="hover"
          >
            {menuOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">Menu</span>
          </button>

          {/* Center: Logo */}
          <a
            href="#"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-2xl tracking-[0.15em] text-[#222222] hover:opacity-80 transition-opacity"
            data-cursor="hover"
          >
            AURELIA
          </a>

          {/* Right: Club Button */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="group flex items-center gap-2 sm:gap-3 rounded-full border border-[#5f4c47] bg-transparent px-3 py-2 sm:px-6 sm:py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#5f4c47] backdrop-blur-md transition-all duration-300 hover:bg-[#e9c6ba] hover:border-[#e9c6ba] hover:text-[#5f4c47] z-10"
            data-cursor="hover"
          >
            <span className="h-[1px] w-3.5 bg-current transition-colors hidden sm:block"></span>
            <span className="hidden sm:inline">Book Now</span>
            <span className="sm:hidden">Book</span>
          </button>
        </div>
      </motion.nav>

      <DiscountModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-40 flex flex-col bg-[#F4EFEA] px-8 py-24 md:px-24 overflow-hidden"
          >
            {/* Background Hover Image */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-40 mix-blend-multiply md:left-1/2 md:opacity-100 md:mix-blend-normal transition-opacity duration-700">
              <AnimatePresence mode="wait">
                {hoveredImage && (
                  <motion.div
                    key={hoveredImage}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
                    className="absolute inset-0 md:inset-y-0 md:right-0 md:left-auto md:w-[50vw] h-full"
                  >
                    <motion.img
                      src={hoveredImage}
                      alt="Menu visual"
                      className="object-cover object-center w-full h-full"
                    />
                    {/* Gradient overlay for text readability on mobile */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#F4EFEA] via-[#F4EFEA]/80 to-transparent md:bg-gradient-to-l md:from-transparent md:via-[#F4EFEA]/50 md:to-[#F4EFEA]" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Elegant Background Light Leak */}
            <div className="absolute inset-0 z-0 light-leak pointer-events-none opacity-60" />

            <div className="relative z-10 flex h-full flex-col justify-between w-full md:w-1/2">
              {/* Overlay Navigation Links */}
              <div className="mt-8 flex flex-col gap-6 md:gap-8">
                <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#222222]/40">Navigation</span>
                <div className="flex flex-col gap-2 md:gap-4" onMouseLeave={() => setHoveredImage(null)}>
                  {links.map((link, i) => (
                    <div key={link.name} className="overflow-hidden">
                      <motion.button
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        transition={{
                          duration: 0.8,
                          delay: i * 0.08,
                          ease: [0.19, 1, 0.22, 1],
                        }}
                        onClick={() => handleLinkClick(link.href)}
                        onMouseEnter={() => setHoveredImage(link.image)}
                        className={`text-left font-serif text-3xl font-light tracking-wide transition-all duration-500 md:text-5xl lg:text-6xl ${hoveredImage && hoveredImage !== link.image
                          ? "text-[#222222]/30"
                          : "text-[#222222] hover:text-[#E0A996] hover:translate-x-4"
                          }`}
                        data-cursor="hover"
                      >
                        {link.name}
                      </motion.button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Overlay Footer */}
              <div className="grid grid-cols-1 gap-8 border-t border-[#222222]/10 pt-12 md:grid-cols-2 md:w-[200%]">
                <div className="flex flex-col gap-2 text-xs uppercase tracking-widest text-[#222222]/50">
                  <span>Enquiries</span>
                  <a href="mailto:artistry@aurelia.com" className="text-sm tracking-normal text-[#222222] hover:text-[#E0A996]" data-cursor="hover">
                    artistry@aurelia.com
                  </a>
                </div>
                <div className="flex gap-6 items-end justify-start md:justify-end text-xs uppercase tracking-widest text-[#222222]/50">
                  <a href="#" className="hover:text-[#E0A996]" data-cursor="hover">Instagram</a>
                  <a href="#" className="hover:text-[#E0A996]" data-cursor="hover">Pinterest</a>
                  <a href="#" className="hover:text-[#E0A996]" data-cursor="hover">Vogue Profile</a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

