"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeft } from "lucide-react";
import Image from "next/image";

interface DiscountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DiscountModal({ isOpen, onClose }: DiscountModalProps) {
  const [showForm, setShowForm] = useState(false);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setShowForm(false);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0 }}
            className="relative flex w-full max-w-4xl flex-col overflow-hidden bg-[#FDFCF8] shadow-2xl md:flex-row md:h-[600px]"
          >
            {/* Left Side - Content */}
            <div className="relative flex flex-1 flex-col items-center justify-center p-8 text-center sm:p-12 md:p-16">
              {/* Optional Subtle Grid Background */}
              <div 
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                  backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
                  backgroundSize: "40px 40px"
                }}
              />

              <div className="relative z-10 flex flex-col items-center w-full max-w-sm mx-auto">
                {/* Logo Area */}
                <div className="mb-8 flex flex-col items-center space-y-2">
                  <span className="font-serif text-2xl tracking-[0.2em] text-[#333]">AURELIA</span>
                  <span className="text-[9px] uppercase tracking-[0.3em] text-[#666]">Est. 2024</span>
                </div>

                <AnimatePresence mode="wait">
                  {!showForm ? (
                    <motion.div 
                      key="buttons"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col items-center w-full"
                    >
                      <h2 className="mb-4 font-serif text-4xl leading-tight text-[#2A3439] sm:text-5xl">
                        You&apos;ve Got A<br />
                        <span className="italic">Mystery Discount!</span>
                      </h2>

                      <p className="mb-8 text-sm text-[#555] max-w-[280px]">
                        To claim your discount, tell us what you&apos;re shopping for today:
                      </p>

                      {/* Buttons */}
                      <div className="flex w-full flex-col space-y-3">
                        <button 
                          onClick={() => setShowForm(true)}
                          className="w-full bg-[#9DA8AE] py-4 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#8B969C]"
                        >
                          Makeup
                        </button>
                        <button 
                          onClick={() => setShowForm(true)}
                          className="w-full bg-[#9DA8AE] py-4 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#8B969C]"
                        >
                          Skincare
                        </button>
                        <button 
                          onClick={() => setShowForm(true)}
                          className="w-full bg-[#9DA8AE] py-4 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#8B969C]"
                        >
                          All Products
                        </button>
                      </div>

                      <button 
                        onClick={onClose}
                        className="mt-8 text-[10px] font-bold uppercase tracking-wider text-[#555] hover:text-black transition-colors"
                      >
                        No thanks, I&apos;ll pass for now
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="form"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col items-center w-full"
                    >
                      <h2 className="mb-4 font-serif text-3xl leading-tight text-[#2A3439] sm:text-4xl">
                        Where should we send your discount?
                      </h2>
                      
                      <p className="mb-8 text-sm text-[#555] max-w-[280px]">
                        Enter your email below to receive your exclusive mystery offer.
                      </p>

                      <form className="w-full space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <input 
                          type="email" 
                          placeholder="Email Address" 
                          required
                          className="w-full border-b border-[#2A3439]/30 bg-transparent px-0 py-3 text-sm text-[#2A3439] placeholder-[#2A3439]/50 focus:border-[#2A3439] focus:outline-none transition-colors"
                        />
                        <button 
                          type="submit"
                          className="w-full bg-[#2A3439] py-4 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#1A2429]"
                        >
                          Reveal My Discount
                        </button>
                      </form>

                      <button 
                        onClick={() => setShowForm(false)}
                        className="mt-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#555] hover:text-black transition-colors"
                      >
                        <ArrowLeft className="h-3 w-3" />
                        Back to options
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Side - Image */}
            <div className="relative hidden flex-1 md:block">
              <img
                src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=1000&auto=format&fit=crop"
                alt="Luxury Beauty Products"
                className="h-full w-full object-cover"
              />
              
              {/* Close Button on Image */}
              <button
                onClick={onClose}
                className="absolute right-4 top-4 rounded-full border border-white/50 bg-black/10 p-2 text-white backdrop-blur-sm transition-all hover:bg-black/20 hover:scale-105"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Mobile Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 block rounded-full p-2 text-gray-500 hover:bg-gray-100 md:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
