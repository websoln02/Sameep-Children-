import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PROGRAMS } from '../data';
import { Check, ShieldCheck, HelpCircle, Sparkles, Star, HeartPulse, User } from 'lucide-react';

interface ProgramsProps {
  onBookClick: () => void;
}

export default function Programs({ onBookClick }: ProgramsProps) {
  const [activeTab, setActiveTab] = useState<string>('prog-1');

  // Interactive packages map for additional coverage
  const clinicalModules = [
    {
      title: 'Vaccination Schedule Audit',
      description: 'Review vaccinations taken elsewhere to suggest catch-up solutions for optimal child protection.',
      icon: ShieldCheck,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'Growth Chart Analysis',
      description: 'Comprehensive physical diagnostics mapping your toddler’s metric curve to WHO indicators.',
      icon: Sparkles,
      color: 'bg-yellow-100 text-yellow-600 font-extrabold'
    },
    {
      title: 'Seasonal Allergy Screening',
      description: 'Targeted assessment for persistent coughing, dust allergies, runny nose, or childhood breathing fits.',
      icon: HeartPulse,
      color: 'bg-rose-100 text-rose-600'
    }
  ];

  return (
    <section id="programs" className="py-16 sm:py-24 bg-gradient-to-b from-sky-50 via-white to-sky-50/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-emerald-600 uppercase tracking-widest text-xs font-bold bg-emerald-50 px-3.5 py-1.5 rounded-full inline-block">
            Child Health Solutions
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-800 tracking-tight leading-tight">
            Comprehensive Child Healthcare Programs
          </h2>
          <div className="w-16 h-1 bg-yellow-400 mx-auto rounded-full mt-2"></div>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-4">
            Preserve your children’s joyful smiles. Explore our premium medical program packages specifically mapped for newborn safety, toddler development, and teen growth checkups.
          </p>
        </div>

        {/* Interactive Program Tabs Selection */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {PROGRAMS.map((prog) => (
            <button
              key={prog.id}
              onClick={() => setActiveTab(prog.id)}
              className={`px-6 py-3 rounded-full text-xs sm:text-sm font-bold transition-all shadow-sm cursor-pointer ${
                activeTab === prog.id
                  ? 'bg-sky-500 text-white hover:bg-sky-600 scale-102 font-extrabold shadow-md'
                  : 'bg-white text-slate-600 border border-slate-100 hover:bg-slate-50'
              }`}
            >
              <span>{prog.title}</span>
              <span className="ml-1.5 opacity-80 text-[10px] sm:text-xs">({prog.ageGroup})</span>
            </button>
          ))}
        </div>

        {/* Selected Program Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          {PROGRAMS.map((prog) => {
            if (prog.id !== activeTab) return null;

            return (
              <motion.div
                key={prog.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-md flex flex-col justify-between"
              >
                <div className="space-y-6">
                  {/* Title & Age Banner info */}
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div>
                      <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 px-3 py-1 rounded-full">
                        Age Focus: {prog.ageGroup}
                      </span>
                      <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-800 tracking-tight mt-2.5">
                        {prog.title}
                      </h3>
                    </div>
                    <div className="bg-emerald-50 text-emerald-700 font-bold text-xs sm:text-sm px-4 py-1.5 rounded-full border border-emerald-100">
                      Duration: {prog.duration}
                    </div>
                  </div>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {prog.description}
                  </p>

                  <div className="border-t border-slate-100 pt-6">
                    <h4 className="font-display font-bold text-slate-800 text-xs sm:text-sm uppercase tracking-wider mb-4">
                      Key Program Inclusions & Benefits:
                    </h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {prog.benefits.map((benefit) => (
                        <div key={benefit} className="flex items-start gap-2.5">
                          <div className="p-1 bg-sky-50 text-sky-500 rounded-full mt-0.5 shrink-0 shadow-xs">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-xs sm:text-sm text-slate-600 font-medium">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-slate-500 font-medium">
                    * Customized vaccine versions (standard / painless) available upon pediatrician consultation guidance.
                  </div>
                  <button
                    onClick={onBookClick}
                    className="w-full sm:w-auto bg-sky-500 hover:bg-sky-600 text-white font-extrabold px-6 py-3 rounded-xl shadow-md shadow-sky-100 transition-all hover:scale-103 active:scale-97 cursor-pointer text-center"
                  >
                    Enroll in program
                  </button>
                </div>
              </motion.div>
            );
          })}

          {/* Right Static Column: Coverage highlights list */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="bg-gradient-to-b from-sky-500 to-sky-600 rounded-3xl p-6 text-white shadow-md flex-1 flex flex-col justify-between">
              <div>
                <span className="bg-white/10 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full mb-4 inline-block border border-white/20">
                  Universal Screening
                </span>
                <h4 className="font-display font-extrabold text-lg sm:text-xl tracking-tight leading-snug">
                  Preventive Child Health Checkups
                </h4>
                <p className="text-white/85 text-xs sm:text-[13px] mt-2.5 leading-relaxed">
                  We look beyond minor symptoms to check total health indicators: vision limits, early hearing thresholds, heart rhythms, posture flat-feet, and speech development curves.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-white/20">
                <button
                  onClick={onBookClick}
                  className="w-full text-center py-2.5 rounded-full bg-white text-sky-600 font-extrabold text-xs tracking-wide shadow-md hover:bg-sky-50 transition-all cursor-pointer"
                >
                  Book Routine Consult
                </button>
              </div>
            </div>

            {/* Quick Tips or FAQ Highlight Card */}
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                  <HelpCircle className="w-4.5 h-4.5" />
                </div>
                <h4 className="font-display font-bold text-slate-800 text-sm">Need Help Choosing?</h4>
              </div>
              <p className="text-slate-500 text-xs leading-relaxed">
                If you are confused about which growth track program fits your newborn or toddler, we offer a dedicated 10-minute briefing session on Harni Ring Road, Vadodara.
              </p>
            </div>
          </div>
        </div>

        {/* Small inline list of healthcare program banners */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-100">
          {clinicalModules.map((mod) => (
            <div key={mod.title} className="bg-white rounded-2xl p-5 border border-slate-100 hover:border-sky-100 shadow-xs flex items-start gap-4">
              <div className={`p-2.5 rounded-xl ${mod.color} shrink-0`}>
                <mod.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-slate-800 text-[14px] leading-snug">{mod.title}</h4>
                <p className="text-slate-500 text-xs mt-1.5 leading-relaxed">{mod.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
