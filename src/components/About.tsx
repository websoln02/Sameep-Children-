import React from 'react';
import { ShieldCheck, Heart, Award, Sparkles, Star, Check } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      title: 'Warm Child-Friendly Clinic',
      description: 'Soft colors, playful visual theme, and integrated kids play space minimize anxiety and stress for patient visits.',
      icon: Heart,
      color: 'bg-rose-100 text-rose-500',
    },
    {
      title: 'Safety, Hygiene & Comfort',
      description: 'Extremely high standards of hospital sanitation and air filtration protection for delicate immune systems.',
      icon: ShieldCheck,
      color: 'bg-emerald-100 text-emerald-500',
    },
    {
      title: 'Experienced Child Specialists',
      description: 'Senior pediatric consult with years of dedicated medical history management for children and neonates.',
      icon: Award,
      color: 'bg-sky-100 text-sky-500',
    },
    {
      title: 'Family-centered Treatment',
      description: 'We believe parents are emotional co-healers. Transparent medication guides without over-prescription.',
      icon: Sparkles,
      color: 'bg-amber-100 text-amber-500',
    }
  ];

  return (
    <section id="about" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* About Headline Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-indigo-600 uppercase tracking-widest text-xs font-bold bg-indigo-50 px-3.5 py-1.5 rounded-full inline-block">
            About Our Hospital
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-800 tracking-tight leading-tight">
            Loved by Parents, <br className="sm:hidden" /> Trusted by Little Patients
          </h2>
          <div className="w-16 h-1 bg-teal-400 mx-auto rounded-full mt-2"></div>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-4">
            Located in the accessible Harni – Warasiya area of Vadodara, **Sameep Children Hospital** has been a safe haven for infants, toddlers, and young adults, providing meticulous pediatric service with ultimate care and warmth.
          </p>
        </div>

        {/* Core Description Split Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Illustration / Doctors Section */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative p-2.5 bg-gradient-to-br from-yellow-200 to-sky-200 rounded-[32px] overflow-hidden shadow-lg">
              <div className="bg-slate-50 rounded-[24px] p-8 text-center relative overflow-hidden">
                {/* Visual medical icon overlay background */}
                <div className="absolute top-2 right-2 text-sky-100 rotate-12 scale-150">
                  <Heart className="w-24 h-24 stroke-[1]" />
                </div>
                
                <span className="bg-sky-500 text-white font-bold text-xs py-1 px-3 rounded-full uppercase tracking-wider relative z-10">
                  OUR PHILOSOPHY
                </span>
                
                <p className="text-slate-700 text-base italic leading-relaxed font-medium mt-6 relative z-10">
                  &ldquo;A playground is where healing is easiest. At Sameep Children Hospital, we translate clinical terminology into gentle, playful treatment workflows that families in Vadodara depend on.&rdquo;
                </p>
                
                <div className="mt-8 border-t border-slate-100 pt-6 relative z-10 flex flex-col items-center justify-center">
                  <h4 className="font-display font-bold text-slate-800 text-base">Sameep Pediatric Team</h4>
                  <p className="text-xs text-slate-500 font-semibold mt-0.5">Harni - Warasiya Area, Vadodara</p>
                  
                  {/* Local Rating Star Banner */}
                  <div className="mt-4 flex items-center gap-1.5 bg-sky-50/80 px-3.5 py-1.5 rounded-xl border border-sky-100">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-3.5 h-3.5 fill-current text-amber-400" />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-slate-700">4.4 ★ (102 Reviews)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sub informational panel listing credentials */}
            <div className="bg-sky-50 rounded-2xl p-5 border border-sky-100 flex items-start gap-3">
              <div className="p-1 text-emerald-600 bg-white rounded-full shadow-xs">
                <Check className="w-4 h-4" />
              </div>
              <div className="text-slate-600 text-xs sm:text-sm">
                <span className="font-bold text-slate-800 block mb-0.5">Premium Pediatric Services</span>
                Registered under standard healthcare boards of Gujarat. Fully compliant vaccination chains and hygienic monitoring instruments.
              </div>
            </div>
          </div>

          {/* Right Column: Values & Treatment Environment Details */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-display font-bold text-2xl text-slate-800 tracking-tight text-center lg:text-left">
              Why Sameep is the Preferred Choice on Harni Ring Road
            </h3>
            
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-center lg:text-left">
              Parents don&apos;t just visit us for prescriptions; they trust us with their child&nbsp;s developmental journey. From painless immunization packages for infants to rapid evaluation and treatment of sudden pediatric high fevers, we strive for medical accuracy and gentle counseling.
            </p>

            {/* List of Highlight Feature Boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((h) => {
                const IconComponent = h.icon;
                return (
                  <div
                    key={h.title}
                    className="p-5 rounded-2xl border border-slate-100 hover:border-sky-200 hover:bg-sky-50/30 transition-all duration-200 flex flex-col gap-3 group"
                  >
                    <div className={`w-10 h-10 rounded-xl ${h.color} flex items-center justify-center transition-transform group-hover:scale-105`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-slate-850 text-sm sm:text-base">{h.title}</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {h.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
