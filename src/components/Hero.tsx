import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, HeartPulse, MapPin, Star, Users, ShieldCheck, Sparkles, Smile, ArrowRight } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
  onEmergencyClick: () => void;
  onContactClick: () => void;
}

export default function Hero({ onBookClick, onEmergencyClick, onContactClick }: HeroProps) {
  const [familiesCount, setFamiliesCount] = useState(25);
  const [reviewsCount, setReviewsCount] = useState(80);

  // Animate the counters upon load
  useEffect(() => {
    const familiesInterval = setInterval(() => {
      setFamiliesCount((prev) => {
        if (prev >= 120) {
          clearInterval(familiesInterval);
          return 120;
        }
        return prev + 5;
      });
    }, 50);

    const reviewsInterval = setInterval(() => {
      setReviewsCount((prev) => {
        if (prev >= 102) {
          clearInterval(reviewsInterval);
          return 102;
        }
        return prev + 2;
      });
    }, 40);

    return () => {
      clearInterval(familiesInterval);
      clearInterval(reviewsInterval);
    };
  }, []);

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-transparent pt-12 pb-20 sm:pb-28">
      
      {/* Playful Floating Background Shapes - Cheerful & Kid-Friendly */}
      <div className="absolute top-10 left-6 w-16 h-16 rounded-full bg-yellow-100/60 blur-md animate-balloon"></div>
      <div className="absolute top-1/4 right-10 w-24 h-24 rounded-full bg-sky-100/60 blur-lg animate-balloon-delayed"></div>
      <div className="absolute bottom-10 left-1/3 w-20 h-20 rounded-full bg-emerald-100/50 blur-md animate-balloon-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-12 h-12 rounded-full bg-rose-100/60 blur-md animate-balloon"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Core Value Proposition & Headings */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Super friendly little sub-badge */}
            <div className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-4 py-1.5 rounded-full text-xs font-bold mb-3 shadow-[0_2px_10px_rgba(14,165,233,0.08)]">
              <span className="w-2 h-2 bg-sky-500 rounded-full"></span>
              <span>Trusted Pediatric Care in Vadodara</span>
            </div>

            {/* Main Catchy Child-friendly Heading */}
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-slate-800 leading-[1.1] tracking-tight">
              Caring for <span className="text-sky-500 relative inline-block">
                Little Smiles
                {/* Underline loop */}
                <span className="absolute left-0 bottom-1.5 w-full h-1 bg-sky-100 rounded-full -z-10"></span>
              </span> <br />
              <span className="text-teal-500 font-display">&amp; Healthy Childhoods</span>
            </h1>

            {/* Beautiful child-friendly reassuring description */}
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Compassionate pediatric healthcare with experienced child specialists and state-of-the-art treatment facilities in the heart of Harni, Vadodara.
            </p>

            {/* Interactive Call to Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
              <button
                onClick={onBookClick}
                className="w-full sm:w-auto bg-sky-500 hover:bg-sky-600 text-white text-base font-extrabold px-8 py-4 rounded-xl shadow-lg shadow-sky-200 transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5 text-white/90" />
                <span>Book Appointment</span>
              </button>

              <button
                onClick={onEmergencyClick}
                className="w-full sm:w-auto bg-rose-500 hover:bg-rose-600 text-white text-base font-bold px-8 py-4 rounded-xl shadow-lg shadow-rose-250 transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center gap-2 text-center"
              >
                <HeartPulse className="w-5 h-5 text-white" />
                <span>Emergency Care</span>
              </button>

              <button
                onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto bg-white text-slate-700 border-2 border-slate-100 px-8 py-4 rounded-xl font-bold text-base hover:border-sky-200 transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Hospital Tour</span>
                <Smile className="w-4.5 h-4.5 text-sky-500" />
              </button>
            </div>

            {/* Vadodara Trust Signoff Panel */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap justify-center lg:justify-start items-center gap-x-6 gap-y-3 text-slate-500 text-xs sm:text-sm font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Modern Clean Equipment</span>
              </div>
              <div className="flex items-center gap-1.5 border-l border-slate-200 pl-4">
                <MapPin className="w-4 h-4 text-sky-500 animate-pulse" />
                <span>Harni Area, Vadodara</span>
              </div>
              <div className="flex items-center gap-1.5 border-l border-slate-200 pl-4">
                <Sparkles className="w-4 h-4 text-yellow-500" />
                <span>Govt. Registered Care</span>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Graphic Block with Floating Interactive Cards */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <div className="relative mx-auto max-w-[340px] sm:max-w-[420px] aspect-[4/5] bg-gradient-to-tr from-sky-200/50 via-teal-100/40 to-yellow-100/40 rounded-[40px] p-6 shadow-inner border border-sky-100/60 flex flex-col justify-between overflow-hidden">
              
              {/* Whimsical Kids-Drawn Grid Overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(#0284c7_1px,transparent_1px)] [background-size:16px_16px] opacity-10"></div>
              
              {/* Doctor Illustrative Portrait Concept Card */}
              <div className="relative z-10 bg-white/95 rounded-3xl p-5 border border-sky-100 shadow-lg mt-2 text-center">
                <div className="w-20 h-20 bg-sky-100 rounded-full mx-auto mb-3.5 flex items-center justify-center border-3 border-teal-300 relative">
                  <Smile className="w-10 h-10 text-sky-500" />
                  <span className="absolute -bottom-1 -right-1 bg-yellow-400 text-sky-900 p-1 rounded-full text-[10px] font-extrabold shadow-sm">OPD</span>
                </div>
                <h3 className="font-display font-bold text-slate-800 text-base leading-tight">Sameep Children Hospital</h3>
                <p className="text-teal-600 text-xs font-semibold mt-0.5">Vadodara, Gujarat</p>
                <div className="bg-yellow-50 rounded-xl p-2.5 mt-3 border border-yellow-100 text-[11px] sm:text-xs">
                  <span className="font-bold text-yellow-700">“Kids deserve a happy healing environment, where medicines feel like a breeze!”</span>
                </div>
              </div>

              {/* Decorative clinical checklist illustration inside the frame */}
              <div className="relative z-10 bg-white/95 rounded-2xl p-4 shadow-md border border-slate-100 flex items-center gap-3">
                <div className="p-2.5 bg-emerald-100 rounded-xl">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="text-left">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Environment</p>
                  <p className="text-xs font-extrabold text-slate-800">100% Sanitized Pediatric Play Area</p>
                </div>
              </div>

              {/* Floating Card 1: 4.4★ Rated Clinic, position top left-aligned */}
              <motion.div
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="absolute top-1/3 -left-4 sm:-left-8 bg-white py-3 px-4 rounded-2xl shadow-xl border border-sky-100 flex items-center gap-2.5 z-20 hover:scale-105 duration-200"
              >
                <div className="bg-amber-100 text-amber-500 p-2 rounded-xl">
                  <Star className="w-5 h-5 fill-current text-amber-400" />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-base font-extrabold text-slate-800">4.4</span>
                    <span className="text-xs text-amber-500 font-extrabold">★</span>
                  </div>
                  <p className="text-[10px] sm:text-xs text-slate-500 font-semibold">{reviewsCount}+ Google Reviews</p>
                </div>
              </motion.div>

              {/* Floating Card 2: 100+ Happy Families */}
              <motion.div
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="absolute bottom-1/4 -right-4 sm:-right-8 bg-white py-3 px-4 rounded-2xl shadow-xl border border-sky-100 flex items-center gap-2.5 z-20 hover:scale-105 duration-200"
              >
                <div className="bg-sky-100 text-sky-500 p-2 rounded-xl">
                  <Users className="w-5 h-5 text-sky-600" />
                </div>
                <div>
                  <p className="text-sm sm:text-base font-extrabold text-slate-800">{familiesCount}+</p>
                  <p className="text-[10px] sm:text-xs text-slate-500 font-semibold">Happy Vadodara Families</p>
                </div>
              </motion.div>

              {/* Floating Card 3: Expert Child Care sign */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="absolute top-6 -right-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-bold py-1.5 px-3.5 rounded-full shadow-lg text-xs flex items-center gap-1 z-20"
              >
                <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                <span>Expert Care</span>
              </motion.div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
