"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#F4EFEA] px-6 py-16 md:px-12 text-[#222222] overflow-hidden">
      {/* Luxury Divider */}
      <div className="absolute top-0 left-6 md:left-12 right-6 md:right-12 h-[1px] bg-gradient-to-r from-transparent via-[#E0A996]/30 to-transparent" />
      
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8 items-start">
          {/* Brand Info */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <h3 className="font-serif text-2xl tracking-[0.2em] text-[#222222] uppercase">
              AURELIA
            </h3>
            <p className="mt-4 max-w-xs font-sans text-xs leading-relaxed text-[#222222]/65">
              Bespoke beauty, high-fashion styling and bridal luxury, capturing the organic elegance of every canvas. Paris & London.
            </p>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-2 items-center text-center md:items-start md:text-left">
            <span className="font-sans text-[10px] uppercase tracking-widest text-[#222222]/40 mb-1">Global Booking</span>
            <a href="mailto:artistry@aurelia.com" className="font-sans text-sm text-[#222222] hover:text-[#E0A996] transition-colors" data-cursor="hover">
              artistry@aurelia.com
            </a>
            <a href="tel:+447700900077" className="font-sans text-sm text-[#222222] hover:text-[#E0A996] transition-colors" data-cursor="hover">
              +44 7700 900077
            </a>
          </div>

          {/* Social connections */}
          <div className="flex flex-col gap-2 items-center md:items-end">
            <span className="font-sans text-[10px] uppercase tracking-widest text-[#222222]/40 mb-1">Social Gallery</span>
            <div className="flex flex-wrap justify-center md:justify-end gap-6 font-sans text-xs uppercase tracking-widest text-[#222222]/70">
              <a href="#" className="hover:text-[#E0A996] transition-colors" data-cursor="hover">Instagram</a>
              <a href="#" className="hover:text-[#E0A996] transition-colors" data-cursor="hover">Pinterest</a>
              <a href="#" className="hover:text-[#E0A996] transition-colors" data-cursor="hover">WhatsApp</a>
              <a href="#" className="hover:text-[#E0A996] transition-colors" data-cursor="hover">Vogue</a>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="flex flex-col-reverse justify-between gap-6 border-t border-[#222222]/10 mt-16 pt-8 text-center md:flex-row md:text-left items-center">
          <div className="font-sans text-[10px] tracking-widest text-[#222222]/50 uppercase">
            © {new Date().getFullYear()} AURELIA ARTISTRY. DESIGNED & BUILT WITH INTENT.
          </div>
          
          <button
            onClick={handleScrollToTop}
            className="font-sans text-[10px] uppercase tracking-widest text-[#222222]/60 hover:text-[#E0A996] transition-colors"
            data-cursor="hover"
          >
            Back to top ↑
          </button>
        </div>

        {/* Giant branding layout backdrop */}
        <div className="mt-20 text-[11vw] leading-none font-serif font-light text-center text-[#E0A996]/10 tracking-tighter select-none pointer-events-none uppercase">
          AURELIA LAURENT
        </div>
      </div>
    </footer>
  );
}
