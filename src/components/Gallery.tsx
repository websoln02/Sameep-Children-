import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';
import { Sparkles, Image as ImageIcon, Smile, Activity } from 'lucide-react';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Facility' | 'Play Area' | 'Consultation' | 'Treatment'>('All');

  // Categories list
  const categories: ('All' | 'Facility' | 'Play Area' | 'Consultation' | 'Treatment')[] = [
    'All',
    'Facility',
    'Play Area',
    'Consultation',
    'Treatment'
  ];

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeFilter === 'All' || item.category === activeFilter
  );

  // Background mock representation color mapper
  const getStylizedBg = (id: string) => {
    switch (id) {
      case 'g-1':
        return 'from-sky-100 to-sky-200/65 text-sky-800';
      case 'g-2':
        return 'from-amber-100 to-amber-200/65 text-amber-800';
      case 'g-3':
        return 'from-rose-100 to-rose-200/65 text-rose-800';
      case 'g-4':
      default:
        return 'from-teal-100 to-teal-200/65 text-teal-800';
    }
  };

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-gradient-to-b from-sky-50/25 via-white to-sky-50/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-teal-600 uppercase tracking-widest text-xs font-bold bg-teal-50 px-3.5 py-1.5 rounded-full inline-block">
            Virtual Tour
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-800 tracking-tight leading-tight">
            Sameep Hospital Interior Tour
          </h2>
          <div className="w-16 h-1 bg-yellow-400 mx-auto rounded-full mt-2"></div>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-4">
            Take a visual tour inside our comfortable outpatient rooms, sanitization facilities, and modern playgrounds in Vadodara designed with children&apos;s peace in mind.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer ${
                activeFilter === cat
                  ? 'bg-sky-500 text-white hover:bg-sky-600 scale-102 font-extrabold'
                  : 'bg-white text-slate-600 border border-slate-100 hover:bg-slate-50 shadow-inner'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Visual Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[300px]">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm flex flex-col hover:shadow-md transition-shadow group cursor-pointer"
              >
                {/* Visual Child-friendly Mock representation block */}
                <div className={`aspect-video w-full bg-gradient-to-br ${getStylizedBg(item.id)} p-5 flex flex-col justify-between relative`}>
                  {/* Decorative background grid */}
                  <div className="absolute inset-0 bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.03]"></div>

                  <div className="flex justify-between items-center relative z-10">
                    <span className="text-[10px] uppercase font-extrabold tracking-wide bg-white/70 backdrop-blur-xs px-2.5 py-1 rounded-full text-slate-800">
                      {item.category}
                    </span>
                    <Sparkles className="w-4 h-4 text-white/80" />
                  </div>

                  {/* Icon illustration of clinic interior */}
                  <div className="flex flex-col items-center justify-center my-2 text-center relative z-10 shrink-0">
                    <Smile className="w-8 h-8 animate-bounce mb-1 opacity-80" />
                    <span className="text-xs font-display font-semibold uppercase tracking-wider text-black/70">
                      Sameep Art Safe-Zone
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-[10px] text-black/60 relative z-10 font-bold self-start bg-white/40 px-2 py-0.5 rounded-md">
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Digital Preview</span>
                  </div>
                </div>

                {/* Sub Description */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-slate-800 text-[15px] group-hover:text-sky-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 text-xs mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between text-[11px] text-teal-600 font-bold">
                    <span>Harni Ring Road Premises</span>
                    <Activity className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Small reassurance block below */}
        <div className="mt-10 text-center text-slate-500 text-xs sm:text-sm font-medium bg-slate-50 border border-slate-100 rounded-2xl p-4 max-w-2xl mx-auto">
          🌸 We maintain a strict clean ventilation cycle in the reception room to minimize cross-infections among child groups waiting for routine outpatient vaccines.
        </div>

      </div>
    </section>
  );
}
