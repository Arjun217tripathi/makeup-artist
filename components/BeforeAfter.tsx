"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section className="relative bg-[#FAF8F6] px-6 py-24 md:px-12 md:py-32">
      {/* Background Soft Glow */}
      <div className="absolute inset-0 z-0 light-leak pointer-events-none opacity-40" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#D4A373] mb-4">The Transformation</span>
          <h2 className="font-serif text-4xl font-light text-[#222222] sm:text-5xl md:text-6xl">
            Before & <span className="italic text-[#E0A996]">After</span> Artistry
          </h2>
          <p className="mt-4 max-w-lg font-sans text-sm leading-relaxed text-[#222222]/65">
            Slide the bar to witness the transition from natural skin to polished runway glow, demonstrating the seamless blending technique.
          </p>
        </div>

        {/* Slider Container */}
        <div
          ref={containerRef}
          onMouseDown={() => setIsDragging(true)}
          onTouchStart={() => setIsDragging(true)}
          className="relative h-[50vh] w-full select-none overflow-hidden rounded-sm border border-[#E0A996]/20 bg-[#F4EFEA] p-1.5 shadow-2xl sm:h-[60vh] md:h-[70vh] cursor-ew-resize"
          data-cursor="hover"
        >
          {/* AFTER Image (Full Size Base) */}
          <div className="h-full w-full overflow-hidden bg-neutral-100">
            <img
              src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=2000"
              alt="After Aurelia Artistry"
              className="h-full w-full object-cover object-center pointer-events-none"
            />
            {/* Label After */}
            <div className="absolute bottom-6 right-6 z-10 rounded-sm glass-luxury px-4 py-2 border border-white/20">
              <span className="font-serif text-xs italic text-[#222222]">The Artistry Finish</span>
            </div>
          </div>

          {/* BEFORE Image (Overlaid, Clipped Width) */}
          <div
            className="absolute left-1.5 top-1.5 bottom-1.5 overflow-hidden"
            style={{ width: `calc(${sliderPosition}% - 12px)` }}
          >
            {/* Fixed width image equal to parent container height/width to prevent distortion */}
            <div
              className="h-full"
              style={{ width: containerRef.current ? containerRef.current.clientWidth - 12 : "1000px" }}
            >
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2000"
                alt="Before Artistry"
                className="h-full w-full object-cover object-center pointer-events-none"
              />
            </div>
            {/* Label Before */}
            <div className="absolute bottom-6 left-6 z-10 rounded-sm glass-luxury px-4 py-2 border border-white/20">
              <span className="font-serif text-xs italic text-[#222222]">Natural Bare Skin</span>
            </div>
          </div>

          {/* Slider Line Divider */}
          <div
            className="absolute top-0 bottom-0 z-20 w-[1.5px] bg-[#E0A996]"
            style={{ left: `${sliderPosition}%` }}
          >
            {/* Drag Handle Button */}
            <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FAF8F6] bg-[#222222] shadow-lg transition-transform duration-300 hover:scale-110">
              {/* Slider Arrow Indicators */}
              <div className="flex gap-1 text-[#FAF8F6]">
                <span className="text-xs">‹</span>
                <span className="text-xs">›</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
