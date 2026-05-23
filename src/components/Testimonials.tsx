import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { Testimonial } from '../types';
import { Star, MessageSquare, ThumbsUp, Sparkles, Smile, ShieldCheck, Heart, Send } from 'lucide-react';

export default function Testimonials() {
  const [reviews, setReviews] = useState<Testimonial[]>(TESTIMONIALS);
  const [parentName, setParentName] = useState('');
  const [childName, setChildName] = useState('');
  const [relation, setRelation] = useState<'Mother' | 'Father'>('Mother');
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName || !reviewText) return;

    // Create a new simulated review
    const newReview: Testimonial = {
      id: `custom-${Date.now()}`,
      parentName,
      childName: childName || undefined,
      relation,
      rating,
      text: reviewText,
      date: 'Today',
      verified: true,
    };

    setReviews([newReview, ...reviews]);
    setParentName('');
    setChildName('');
    setReviewText('');
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Headline */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-pink-600 uppercase tracking-widest text-xs font-bold bg-pink-50 px-3.5 py-1.5 rounded-full inline-block">
            Parent Testimonials
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-800 tracking-tight leading-tight">
            Loved By Families on Harni Ring Road
          </h2>
          <div className="w-16 h-1 bg-yellow-400 mx-auto rounded-full mt-2"></div>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-4">
            Read transparent reviews written by real mothers & fathers in Vadodara. Our hospital enjoys a **4.4★ rated community highlight** on local maps directory.
          </p>
        </div>

        {/* Two-Column Grid: Reviews List vs Submit Review Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Beautiful list of reviews with staggered presentation */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="font-display font-bold text-slate-850 text-lg mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-sky-500" />
              <span>Recent Feedback ({reviews.length})</span>
            </h3>

            <div className="overflow-y-auto max-h-[560px] pr-2 space-y-4">
              <AnimatePresence initial={false}>
                {reviews.map((rev) => (
                  <motion.div
                    key={rev.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="p-5 sm:p-6 bg-slate-50 hover:bg-slate-100/70 border border-slate-100 rounded-2xl sm:rounded-3xl transition-colors duration-200 shadow-xs relative"
                  >
                    {/* Star counter */}
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < rev.rating ? 'fill-current text-amber-400' : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>

                      <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Verified Patient</span>
                      </div>
                    </div>

                    <p className="text-slate-700 text-xs sm:text-sm leading-relaxed italic mb-4">
                      &ldquo;{rev.text}&rdquo;
                    </p>

                    <div className="flex items-center justify-between mt-3 text-xs">
                      <div>
                        <span className="font-display font-bold text-slate-800 text-sm">{rev.parentName}</span>
                        {rev.childName && (
                          <span className="text-slate-500 font-semibold ml-1 text-xs">
                            ({rev.relation} of {rev.childName})
                          </span>
                        )}
                      </div>
                      <span className="text-slate-400 font-medium">{rev.date}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Dynamic submission panel */}
          <div className="lg:col-span-5 bg-gradient-to-tr from-sky-50/50 via-teal-50/30 to-yellow-50/40 border border-sky-100 rounded-[35px] p-6 sm:p-8 relative">
            
            {/* Header info */}
            <div className="space-y-2 mb-6">
              <span className="bg-sky-100 text-sky-700 font-extrabold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider">
                Parents Feedback Desk
              </span>
              <h3 className="font-display font-bold text-slate-800 text-lg leading-snug">
                Share Your Experience
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Your suggestions guide Dr. Sameep & our nursing department to serve child wellness even better.
              </p>
            </div>

            {/* Success state dialog indicator */}
            <AnimatePresence>
              {success && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-4 text-center text-xs text-emerald-800 font-bold flex flex-col items-center gap-2"
                >
                  <Smile className="w-8 h-8 text-emerald-600 animate-bounce" />
                  <div>
                    <span className="block text-[13px] font-extrabold">Review Added Successfully!</span>
                    Thank you for your valuable feedback. It updates live on this hospital portal view.
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submission Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Parent Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mrs. Jalpa Amin"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-300 text-xs text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Child Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Vivaan"
                    value={childName}
                    onChange={(e) => setChildName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-300 text-xs text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Relation
                  </label>
                  <select
                    value={relation}
                    onChange={(e) => setRelation(e.target.value as any)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-300 text-xs text-slate-800"
                  >
                    <option value="Mother">Mother</option>
                    <option value="Father">Father</option>
                  </select>
                </div>
              </div>

              {/* Numerical stars rating selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Rating Selection ({rating} Stars)
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 rounded-lg hover:scale-110 active:scale-95 transition-transform"
                    >
                      <Star
                        className={`w-7 h-7 cursor-pointer ${
                          star <= rating ? 'fill-current text-amber-400' : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Your Treatment Experience *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Tell us about Dr. Sameep, clinical cleanliness, or vaccine support comfort..."
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-300 text-xs text-slate-800 leading-relaxed resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer bg-sky-500 hover:bg-sky-600 text-white font-extrabold py-3 px-6 rounded-2xl text-xs sm:text-sm shadow-md transition-transform active:scale-97 flex items-center justify-center gap-1"
              >
                <Send className="w-4.5 h-4.5 text-white mr-1" />
                Submit Review
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
