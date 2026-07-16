"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, Sparkle } from "lucide-react";

const storyData = [
  {
    id: "01",
    title: "Preparation",
    story: "The quiet moments before the chaos begins. Setting up the station, curating the palette, and visualizing the final look.",
    location: "Studio 54, NYC",
    style: "Editorial Glamour",
    timeTaken: "30 mins",
    note: "Clean brushes, clear mind.",
    products: "Sanitizer, Towels, Palettes",
    brush: "N/A",
    lighting: "Natural Ambient",
    photographer: "Mario Testino",
    hairstylist: "Chris Appleton",
    duration: "30 mins",
    clientMood: "Relaxed",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200",
  },
  {
    id: "02",
    title: "Skin Preparation",
    story: "Creating the perfect canvas. Deep hydration and a lymphatic massage to awaken the complexion before any color is applied.",
    location: "Plaza Hotel, Penthouse",
    style: "Bridal Glow",
    timeTaken: "25 mins",
    note: "Hydration is the secret.",
    products: "La Mer Cream, Rose Water",
    brush: "Fingertips",
    lighting: "Softbox, 5600K",
    photographer: "Annie Leibovitz",
    hairstylist: "Jen Atkin",
    duration: "25 mins",
    clientMood: "Excited",
    image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=1200",
  },
  {
    id: "03",
    title: "Brush Selection",
    story: "Every stroke matters. Selecting the exact density and shape of bristle to ensure seamless blending and precise application.",
    location: "Paris Fashion Week",
    style: "Runway Avant-Garde",
    timeTaken: "5 mins",
    note: "The right tool for the right texture.",
    products: "Hakuhodo Brushes",
    brush: "Various Custom",
    lighting: "Ring Light",
    photographer: "Peter Lindbergh",
    hairstylist: "Guido Palau",
    duration: "5 mins",
    clientMood: "Focused",
    image: "https://images.unsplash.com/photo-1512496015851-a1fbaf69289b?q=80&w=1200",
  },
  {
    id: "04",
    title: "Foundation Matching",
    story: "Alchemy in motion. Custom mixing three different shades and textures to perfectly mimic the client's natural undertone.",
    location: "Milan, Italy",
    style: "Flawless Matte",
    timeTaken: "15 mins",
    note: "Undertone is everything.",
    products: "Armani Luminous Silk",
    brush: "Dual-fiber stippling",
    lighting: "Daylight LED",
    photographer: "Steven Meisel",
    hairstylist: "Sam McKnight",
    duration: "15 mins",
    clientMood: "Patient",
    image: "https://images.unsplash.com/photo-1583241475880-083f84372725?q=80&w=1200",
  },
  {
    id: "05",
    title: "Eye Makeup",
    story: "Building depth and dimension. Layering powders, creams, and glosses to create a gaze that captivates the camera.",
    location: "London Studio",
    style: "Smoldering Smoky",
    timeTaken: "40 mins",
    note: "Blend until your wrist hurts.",
    products: "Pat McGrath Mothership",
    brush: "Tapered blending",
    lighting: "Dramatic side lighting",
    photographer: "Mert & Marcus",
    hairstylist: "Eugene Souleiman",
    duration: "40 mins",
    clientMood: "Fierce",
    image: "https://images.unsplash.com/photo-1508186225823-0963cfd70536?q=80&w=1200",
  },
  {
    id: "06",
    title: "Final Touches",
    story: "The crucial last look. A dusting of translucent powder, a spritz of setting spray, and a touch of gloss before stepping out.",
    location: "Cannes Film Festival",
    style: "Red Carpet Radiance",
    timeTaken: "10 mins",
    note: "Don't overdo the powder.",
    products: "Charlotte Tilbury Flawless Filter",
    brush: "Large fluffy brush",
    lighting: "Vanity Bulbs",
    photographer: "Greg Williams",
    hairstylist: "Oribe",
    duration: "10 mins",
    clientMood: "Nervous but ready",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200",
  },
  {
    id: "07",
    title: "Photoshoot",
    story: "Stepping back and letting the artistry shine. Watching the look come alive under the flashes and the client's confidence soar.",
    location: "Vogue Headquarters",
    style: "High Fashion Cover",
    timeTaken: "120 mins",
    note: "Magic happens on set.",
    products: "Various",
    brush: "Touch-up sponges",
    lighting: "Profoto Strobes",
    photographer: "Craig McDean",
    hairstylist: "Luigi Murenu",
    duration: "2 hours",
    clientMood: "Empowered",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200",
  },
];

export default function BehindTheScenes() {
  const [activeStep, setActiveStep] = useState(0);

  // Auto-play interval
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % storyData.length);
    }, 6000); // 6 seconds per slide

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative bg-[#F4EFEA] text-[#222222] overflow-hidden min-h-screen flex items-center">
      
      {/* Title */}
      <div className="absolute top-12 left-6 lg:top-24 lg:left-24 z-20 px-6 pt-24 pb-4 lg:p-0 pointer-events-none">
        <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#D4A373] mb-4 block">BEHIND THE ART</span>
        <h2 className="font-serif text-5xl lg:text-7xl xl:text-8xl font-light leading-tight">
          The Beauty <br className="hidden lg:block" />
          <span className="italic text-[#E0A996] lg:ml-8">Nobody Sees</span>
        </h2>
      </div>

      {/* Cinematic Progress Indicator */}
      <div className="hidden lg:flex absolute left-24 top-1/2 -translate-y-1/2 z-20 flex-col gap-6">
         {/* Vertical Line */}
         <div className="absolute left-[3px] top-0 bottom-0 w-[1px] bg-[#E0A996]/20">
           <motion.div 
             className="w-full bg-[#D4A373]"
             initial={{ height: "0%" }}
             animate={{ height: `${(activeStep / (storyData.length - 1)) * 100}%` }}
             transition={{ duration: 0.3, ease: "easeOut" }}
           />
         </div>

         {storyData.map((story, idx) => (
           <button 
             key={story.id} 
             onClick={() => setActiveStep(idx)}
             className="flex items-center gap-4 relative z-10 text-left group"
           >
             <div className={`w-2 h-2 rounded-full transition-colors duration-500 ${activeStep === idx ? 'bg-[#D4A373]' : 'bg-[#E0A996]/30 group-hover:bg-[#E0A996]/60'}`} />
             <span className={`font-sans text-xs tracking-widest transition-all duration-500 uppercase ${activeStep === idx ? 'text-[#222222] font-medium translate-x-2' : 'text-[#222222]/40 group-hover:text-[#222222]/60'}`}>
               {story.id} <span className="hidden xl:inline">{story.title}</span>
             </span>
           </button>
         ))}
      </div>

      {/* Carousel Container */}
      <div className="w-full h-auto lg:h-screen pt-48 lg:pt-0 relative flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="w-full lg:w-screen h-auto lg:h-screen flex items-center justify-center relative py-16 lg:py-0 px-6 lg:px-0"
          >
             {/* Content Layout */}
             <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center lg:pl-64 xl:pl-80">
                
                {/* Left Side: Text / Story */}
                <div className="lg:col-span-5 flex flex-col justify-center order-2 lg:order-1 relative z-10">
                   {/* Background Number */}
                   <span className="font-serif text-[#D4A373] text-7xl lg:text-9xl opacity-10 absolute -top-16 lg:-top-24 -left-4 lg:-left-12 select-none pointer-events-none">
                     {storyData[activeStep].id}
                   </span>
                   
                   <motion.h3 
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.6 }}
                     className="font-serif text-3xl lg:text-4xl xl:text-5xl mb-6 relative z-10"
                   >
                     {storyData[activeStep].title}
                   </motion.h3>
                   
                   <motion.p 
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.6, delay: 0.1 }}
                     className="font-sans text-sm lg:text-base leading-relaxed text-[#222222]/70 mb-10 max-w-sm"
                   >
                     {storyData[activeStep].story}
                   </motion.p>

                   {/* Meta info */}
                   <motion.div 
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.6, delay: 0.2 }}
                     className="flex flex-col gap-4 font-sans text-[11px] lg:text-xs tracking-widest text-[#222222]/60 uppercase"
                   >
                      <div className="flex items-center gap-3"><MapPin className="w-4 h-4 text-[#D4A373]" /> {storyData[activeStep].location}</div>
                      <div className="flex items-center gap-3"><Sparkle className="w-4 h-4 text-[#D4A373]" /> {storyData[activeStep].style}</div>
                      <div className="flex items-center gap-3"><Clock className="w-4 h-4 text-[#D4A373]" /> {storyData[activeStep].timeTaken}</div>
                   </motion.div>

                   {/* Handwritten Note */}
                   <motion.div 
                     initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                     animate={{ opacity: 1, scale: 1, rotate: -3 }}
                     transition={{ duration: 0.8, delay: 0.4 }}
                     className="mt-12 opacity-80 pl-4 border-l-2 border-[#E0A996]"
                   >
                      <p className="font-serif italic text-xl lg:text-2xl text-[#E0A996]">"{storyData[activeStep].note}"</p>
                   </motion.div>
                </div>

                {/* Right Side: Image with Hover Details */}
                <div className="lg:col-span-7 order-1 lg:order-2 w-full h-[50vh] lg:h-[75vh] relative group overflow-hidden cursor-crosshair">
                   {/* Decorative corner lines */}
                   <div className="absolute top-0 right-0 w-16 h-[1px] bg-[#222222]/20 z-10 pointer-events-none" />
                   <div className="absolute bottom-0 left-0 w-16 h-[1px] bg-[#222222]/20 z-10 pointer-events-none" />
                   <div className="absolute top-0 right-0 w-[1px] h-16 bg-[#222222]/20 z-10 pointer-events-none" />
                   <div className="absolute bottom-0 left-0 w-[1px] h-16 bg-[#222222]/20 z-10 pointer-events-none" />

                   <motion.img 
                     initial={{ clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)", scale: 1.05 }}
                     animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", scale: 1 }}
                     transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
                     src={storyData[activeStep].image} 
                     alt={storyData[activeStep].title} 
                     className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                   />

                   {/* Subtle Grain Overlay */}
                   <div className="absolute inset-0 bg-[#E0A996]/5 mix-blend-color opacity-50 pointer-events-none" />

                   {/* Hover Interaction: Backstage Info Overlay */}
                   <div className="absolute inset-0 bg-[#222222]/80 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-700 flex items-center justify-center p-8 lg:p-12">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-4 sm:gap-y-8 w-full max-w-lg text-[#F4EFEA]">
                         <DetailItem label="Products" value={storyData[activeStep].products} delay="group-hover:delay-100" />
                         <DetailItem label="Brushes" value={storyData[activeStep].brush} delay="group-hover:delay-150" />
                         <DetailItem label="Lighting" value={storyData[activeStep].lighting} delay="group-hover:delay-200" />
                         <DetailItem label="Photographer" value={storyData[activeStep].photographer} delay="group-hover:delay-250" />
                         <DetailItem label="Hair" value={storyData[activeStep].hairstylist} delay="group-hover:delay-300" />
                         <DetailItem label="Client Mood" value={storyData[activeStep].clientMood} delay="group-hover:delay-350" />
                      </div>
                   </div>
                </div>
             </div>
          </motion.div>
        </AnimatePresence>
      </div>

    </section>
  );
}

function DetailItem({ label, value, delay }: { label: string; value: string; delay: string }) {
  return (
    <div className={`flex flex-col gap-1 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ${delay}`}>
      <span className="font-sans text-[10px] uppercase tracking-widest text-[#E0A996]">{label}</span>
      <span className="font-serif italic text-base lg:text-lg tracking-wide">{value}</span>
    </div>
  );
}

