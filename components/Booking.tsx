"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, MapPin, Sparkles, Send, Check } from "lucide-react";

// Form validation schema with zod
const bookingSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  occasion: z.string().min(1, "Please select your occasion"),
  location: z.string().min(1, "Please select a styling location"),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a preferred time slot"),
  message: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

const occasions = [
  "Luxury Bridal Ceremony",
  "Editorial Campaign Shoot",
  "Celebrity / Red Carpet Glamour",
  "Fashion Week Runway Prep",
  "Private Masterclass Session",
];

const locations = [
  "On-Location (Worldwide Travel)",
  "London Artistry Suite (Mayfair)",
  "Paris Artistry Suite (Le Marais)",
];

const timeSlots = ["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM"];

export default function Booking() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedTime, setSelectedTime] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      occasion: "",
      location: "",
      time: "",
    },
  });

  const onSubmit = async (data: BookingFormValues) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitted(true);
    reset();
  };

  return (
    <section id="booking" className="relative bg-[#FAF8F6] px-6 py-24 md:px-12 md:py-32">
      {/* Background visual light leaks */}
      <div className="absolute inset-0 z-0 light-leak pointer-events-none opacity-40" />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#D4A373] mb-4">Artistry Concierge</span>
          <h2 className="font-serif text-4xl font-light text-[#222222] sm:text-5xl md:text-6xl">
            Book Your <span className="italic text-[#E0A996]">Artistry</span> Experience
          </h2>
          <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-[#222222]/65">
            Let's design a customized visual identity for your campaign or ceremony. Schedule your personal bridal or editorial consultation.
          </p>
        </div>

        {/* Booking Card */}
        <div className="overflow-hidden rounded-xl border border-[#E0A996]/20 bg-white p-8 shadow-xl md:p-12">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="booking-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-6"
              >
                {/* Name & Email fields */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="relative flex flex-col">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-[#222222]/50 mb-2">Full Name</label>
                    <input
                      type="text"
                      {...register("name")}
                      placeholder="e.g. Lady Isabella"
                      className="rounded-sm border border-[#E0A996]/20 bg-[#FAF8F6] px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#E0A996]"
                    />
                    {errors.name && (
                      <span className="mt-1 text-[10px] text-red-500 font-sans">{errors.name.message}</span>
                    )}
                  </div>

                  <div className="relative flex flex-col">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-[#222222]/50 mb-2">Email Address</label>
                    <input
                      type="email"
                      {...register("email")}
                      placeholder="e.g. isabella@luxury.com"
                      className="rounded-sm border border-[#E0A996]/20 bg-[#FAF8F6] px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#E0A996]"
                    />
                    {errors.email && (
                      <span className="mt-1 text-[10px] text-red-500 font-sans">{errors.email.message}</span>
                    )}
                  </div>
                </div>

                {/* Phone & Occasion fields */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="relative flex flex-col">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-[#222222]/50 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      {...register("phone")}
                      placeholder="+44 7700 900077"
                      className="rounded-sm border border-[#E0A996]/20 bg-[#FAF8F6] px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#E0A996]"
                    />
                    {errors.phone && (
                      <span className="mt-1 text-[10px] text-red-500 font-sans">{errors.phone.message}</span>
                    )}
                  </div>

                  <div className="relative flex flex-col">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-[#222222]/50 mb-2">Occasion Type</label>
                    <select
                      {...register("occasion")}
                      className="rounded-sm border border-[#E0A996]/20 bg-[#FAF8F6] px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#E0A996] appearance-none"
                    >
                      <option value="">Select styling occasion...</option>
                      {occasions.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                    {errors.occasion && (
                      <span className="mt-1 text-[10px] text-red-500 font-sans">{errors.occasion.message}</span>
                    )}
                  </div>
                </div>

                {/* Location & Date selection */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="relative flex flex-col">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-[#222222]/50 mb-2">Styling Location</label>
                    <select
                      {...register("location")}
                      className="rounded-sm border border-[#E0A996]/20 bg-[#FAF8F6] px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#E0A996] appearance-none"
                    >
                      <option value="">Select location details...</option>
                      {locations.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                    {errors.location && (
                      <span className="mt-1 text-[10px] text-red-500 font-sans">{errors.location.message}</span>
                    )}
                  </div>

                  <div className="relative flex flex-col">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-[#222222]/50 mb-2">Appointment Date</label>
                    <div className="relative">
                      <input
                        type="date"
                        {...register("date")}
                        className="w-full rounded-sm border border-[#E0A996]/20 bg-[#FAF8F6] px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#E0A996]"
                      />
                    </div>
                    {errors.date && (
                      <span className="mt-1 text-[10px] text-red-500 font-sans">{errors.date.message}</span>
                    )}
                  </div>
                </div>

                {/* Time slot picker */}
                <div className="relative flex flex-col">
                  <label className="font-sans text-[10px] uppercase tracking-widest text-[#222222]/50 mb-2">Preferred Time Slot</label>
                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => {
                          setSelectedTime(slot);
                          setValue("time", slot, { shouldValidate: true });
                        }}
                        className={`w-full sm:w-auto rounded-sm border px-4 sm:px-6 py-2.5 text-xs tracking-wider transition-all duration-300 ${
                          selectedTime === slot
                            ? "border-[#E0A996] bg-[#E0A996] text-white"
                            : "border-[#E0A996]/20 bg-[#FAF8F6] text-[#222222]/70 hover:border-[#E0A996]"
                        }`}
                        data-cursor="hover"
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  {errors.time && (
                    <span className="mt-2 text-[10px] text-red-500 font-sans">{errors.time.message}</span>
                  )}
                </div>

                {/* Message Field */}
                <div className="relative flex flex-col">
                  <label className="font-sans text-[10px] uppercase tracking-widest text-[#222222]/50 mb-2">Special Requests / Gown Details</label>
                  <textarea
                    {...register("message")}
                    rows={4}
                    placeholder="Describe your desired skin texture, photoshoot theme, or jewelry detailing..."
                    className="rounded-sm border border-[#E0A996]/20 bg-[#FAF8F6] px-4 py-3 text-sm text-[#222222] outline-none transition-colors focus:border-[#E0A996]"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group mt-6 flex w-full items-center justify-center gap-3 rounded-sm bg-[#222222] py-4 text-xs font-semibold uppercase tracking-widest text-[#FAF8F6] transition-all duration-500 hover:bg-[#E0A996] hover:text-[#222222] disabled:opacity-50"
                  data-cursor="hover"
                >
                  {isSubmitting ? (
                    <span>Requesting Concierge...</span>
                  ) : (
                    <>
                      <span>Request Booking</span>
                      <Send className="h-4.5 w-4.5" />
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="booking-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="flex flex-col items-center py-12 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E0A996]/15 text-[#E0A996] mb-8">
                  <Check className="h-8 w-8" />
                </div>
                
                <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#D4A373] mb-2">Request Confirmed</span>
                <h3 className="font-serif text-3xl font-light text-[#222222]">
                  Welcome to <br />
                  <span className="italic text-[#E0A996]">Aurelia Artistry</span>
                </h3>
                
                <p className="mt-6 max-w-md font-sans text-sm leading-relaxed text-[#222222]/70">
                  Your appointment request has been submitted. Our luxury concierge team will review the availability for your wedding day/campaign shoot and email you with final confirmations within 24 hours.
                </p>

                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 rounded-full border border-[#222222]/15 bg-transparent px-8 py-3 text-xs uppercase tracking-widest text-[#222222] transition-colors hover:bg-[#222222]/5"
                  data-cursor="hover"
                >
                  Make Another Request
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
