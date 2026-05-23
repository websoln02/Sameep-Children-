import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data';
import { FAQItem } from '../types';
import { ChevronDown, HelpCircle, Activity, Sparkles } from 'lucide-react';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [activeCategory, setActiveCategory] = useState<'All' | 'General' | 'Vaccination' | 'Emergency' | 'Wellness'>('All');

  const categories: ('All' | 'General' | 'Vaccination' | 'Emergency' | 'Wellness')[] = [
    'All',
    'General',
    'Vaccination',
    'Emergency',
    'Wellness'
  ];

  const filteredFaqs = FAQS.filter(
    (faq) => activeCategory === 'All' || faq.category === activeCategory
  );

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        {/* Section Headline */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-indigo-600 uppercase tracking-widest text-xs font-bold bg-indigo-50 px-3.5 py-1.5 rounded-full inline-block">
            Frequently Answered
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-800 tracking-tight leading-tight">
            Parents Common Queries Answered
          </h2>
          <div className="w-16 h-1 bg-yellow-400 mx-auto rounded-full mt-2"></div>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-4">
            We understand that parenting comes with numerous safety. Browse standard answers on schedules, age guidelines, and emergency outpatient care at Sameep children&apos;s hospital.
          </p>
        </div>

        {/* Category filtering pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setOpenId(null); // Clear selected so transition is neat
              }}
              className={`px-4.5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-indigo-500 text-white hover:bg-indigo-600 scale-102 shadow-sm'
                  : 'bg-slate-150 text-slate-600 hover:bg-slate-100 border border-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordions lists */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`border rounded-2xl sm:rounded-3xl transition-all duration-300 ${
                  isOpen
                    ? 'border-sky-300 bg-sky-50/20 shadow-md'
                    : 'border-slate-100 bg-white hover:bg-slate-50 shadow-xs'
                }`}
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold cursor-pointer text-slate-800 text-sm sm:text-base select-none gap-4"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className={`w-5 h-5 shrink-0 transition-colors ${isOpen ? 'text-sky-500' : 'text-slate-400'}`} />
                    <span className="font-display pr-4 font-bold text-slate-800">{faq.question}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-slate-500 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-sky-500' : ''
                    }`}
                  />
                </button>

                {/* Animated Inner Collapsible Answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100 bg-white rounded-b-3xl">
                        {faq.answer}
                        
                        {/* Interactive prompt trigger */}
                        <div className="mt-3.5 pt-3.5 border-t border-slate-50 flex items-center justify-between text-[11px] text-teal-600 font-bold">
                          <span>Classification: {faq.category} Pediatric Guidance</span>
                          <span className="flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-yellow-500" />
                            Verified Solution
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Suggestion prompt below */}
        <div className="mt-12 text-center p-6 bg-gradient-to-tr from-sky-50 to-indigo-50/60 rounded-[28px] border border-sky-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left space-y-1">
            <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-800">Still have a pending question or medical doubt?</h4>
            <p className="text-slate-550 text-xs leading-relaxed">Reach out directly via our real-time on-call counseling service or book a child physical session.</p>
          </div>
          <a
            href="tel:+919000000000"
            className="shrink-0 bg-white border border-slate-200 hover:border-indigo-200 text-indigo-600 font-extrabold text-xs sm:text-sm px-6 py-2.5 rounded-full shadow-xs transition-transform hover:scale-102"
          >
            Ask Pediatrician
          </a>
        </div>

      </div>
    </section>
  );
}
