import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BLOG_TIPS } from '../data';
import { BlogTip } from '../types';
import { BookOpen, Clock, User, Heart, X, Sparkles, AlertCircle, Bookmark } from 'lucide-react';

export default function BlogSection() {
  const [selectedTip, setSelectedTip] = useState<BlogTip | null>(null);

  return (
    <section id="blog" className="py-16 sm:py-24 bg-gradient-to-b from-white via-sky-50/20 to-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Headline */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-sky-600 uppercase tracking-widest text-xs font-bold bg-sky-50 px-3.5 py-1.5 rounded-full inline-block">
            Pediatric Guidance & Tips
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-800 tracking-tight leading-tight">
            Sameep Pediatric Wellness Corner
          </h2>
          <div className="w-16 h-1 bg-yellow-400 mx-auto rounded-full mt-2"></div>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-4">
            Gain guidance from senior doctors! Browse routine tips regarding baby flu immunity, complementary weaning feeds, and digital screen-safe guidance.
          </p>
        </div>

        {/* Blog Posts Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_TIPS.map((tip, index) => (
            <motion.div
              key={tip.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl border border-slate-100 hover:border-sky-100 p-6 shadow-xs flex flex-col justify-between cursor-pointer group"
              onClick={() => setSelectedTip(tip)}
            >
              <div className="space-y-4">
                
                {/* Meta details */}
                <div className="flex justify-between items-center text-xs">
                  <span className="bg-sky-50 text-sky-700 font-extrabold text-[10px] sm:text-xs px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {tip.category}
                  </span>
                  <div className="flex items-center gap-1 text-slate-400 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{tip.readTime}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-slate-800 text-base sm:text-lg tracking-tight group-hover:text-sky-600 transition-colors leading-snug">
                  {tip.title}
                </h3>

                {/* Summary */}
                <p className="text-slate-500 text-xs sm:text-[13px] leading-relaxed line-clamp-3">
                  {tip.summary}
                </p>

              </div>

              {/* Author & Action */}
              <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-bold text-slate-400 group-hover:text-sky-600 transition-colors">
                <div className="flex items-center gap-1.5 font-medium">
                  <User className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600 text-xs">{tip.author}</span>
                </div>
                
                <span className="text-sky-500 flex items-center gap-1 sm:text-dash text-xs">
                  Read Article &rarr;
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Read-More Modal Drawer (AnimatePresence) */}
        <AnimatePresence>
          {selectedTip && (
            <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
              
              {/* Darkened visual overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedTip(null)}
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
              ></motion.div>

              {/* Modal Body */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                transition={{ type: 'spring', damping: 25 }}
                className="bg-white rounded-[32px] max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative z-10 border border-slate-100 overflow-hidden"
              >
                
                {/* Visual header */}
                <div className="flex justify-between items-start mb-6">
                  <span className="bg-sky-100 text-sky-800 font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full">
                    {selectedTip.category}
                  </span>
                  
                  <button
                    onClick={() => setSelectedTip(null)}
                    className="p-1.5 rounded-full text-slate-400 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5 text-slate-700" />
                  </button>
                </div>

                <div className="space-y-4 mb-6">
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-800 tracking-tight leading-snug">
                    {selectedTip.title}
                  </h3>
                  
                  <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      <span className="text-slate-650">{selectedTip.author}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{selectedTip.readTime}</span>
                    </span>
                  </div>
                </div>

                {/* Article body content */}
                <div className="bg-slate-50 rounded-2xl p-5 sm:p-6 mb-6 border border-slate-100 max-h-[250px] overflow-y-auto">
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed whitespace-pre-line text-left">
                    {selectedTip.content}
                  </p>
                </div>

                {/* Tags lists */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {selectedTip.tags.map((tg) => (
                    <span key={tg} className="bg-indigo-50 text-indigo-700 font-bold text-[10px] px-2.5 py-0.5 rounded-md">
                      #{tg}
                    </span>
                  ))}
                </div>

                {/* Submitting Actions */}
                <div className="flex justify-between items-center pt-4 border-t border-slate-100 text-xs">
                  <span className="text-slate-400 flex items-center gap-1 italic font-medium">
                    <AlertCircle className="w-4 h-4 text-yellow-500 shrink-0" />
                    For emergency diagnostics seek live pediatric consult.
                  </span>
                  
                  <button
                    onClick={() => setSelectedTip(null)}
                    className="bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-xs px-5 py-2 rounded-full shadow-xs cursor-pointer"
                  >
                    Got It!
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
