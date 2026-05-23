import React from 'react';
import { motion } from 'motion/react';
import { Award, Smile, ShieldCheck, HeartPulse, UserCheck, ThumbsUp, Heart, Users, CheckCircle } from 'lucide-react';

export default function TrustBadge() {
  const trustFeatures = [
    {
      title: 'Experienced Pediatric Doctors',
      description: 'Expert, empathetic children specialists who guide you patiently with clinical clarity.',
      icon: Award,
      color: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    },
    {
      title: 'Child-Friendly Environment',
      description: 'Custom designed cartoon toys, building blocks, and color palettes that put anxious minds at ease.',
      icon: Smile,
      color: 'bg-amber-50 text-amber-600 border-amber-100',
    },
    {
      title: 'Safe & Hygienic Facilities',
      description: 'Airfiltration filters, sterilizers, and frequent automated clinical cleanings for baby safety.',
      icon: ShieldCheck,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    },
    {
      title: 'Emergency Contact Support',
      description: 'Prompt assistance for spike fevers, accidental swallows, dehydration, or breathing fits.',
      icon: HeartPulse,
      color: 'bg-rose-50 text-rose-600 border-rose-100',
    },
    {
      title: 'Caring Nursing Staff',
      description: 'Humble, trained nursing practitioners specializing in drawing blood gently and administering painless shots.',
      icon: UserCheck,
      color: 'bg-sky-50 text-sky-600 border-sky-100',
    },
    {
      title: 'Affordable Care',
      description: 'Transparent OPD rates and diagnostics. Perfect pediatric medicine advice without over-billing.',
      icon: ThumbsUp,
      color: 'bg-teal-50 text-teal-600 border-teal-100',
    },
    {
      title: 'Personalized Attention',
      description: 'Your child is unique. We track historic developmental statistics, heights, and milestones carefully.',
      icon: Heart,
      color: 'bg-pink-50 text-pink-600 border-pink-100',
    },
    {
      title: 'Trusted in Vadodara',
      description: 'Over 102+ real local community reviews on Harni Ring Road boasting a fantastic 4.4★ score.',
      icon: Users,
      color: 'bg-cyan-50 text-cyan-600 border-cyan-100',
    }
  ];

  return (
    <section id="why-us" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-indigo-600 uppercase tracking-widest text-xs font-bold bg-indigo-50 px-3.5 py-1.5 rounded-full inline-block">
            Our Standard of Excellence
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-800 tracking-tight leading-tight">
            Why Parents Trust Sameep Hospital
          </h2>
          <div className="w-16 h-1 bg-yellow-400 mx-auto rounded-full mt-2"></div>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-4">
            We put child welfare of Vadodara first. Discover the key pillars of clinical performance, safety discipline, and friendly healthcare that make us parents’ top-rated pediatric home.
          </p>
        </div>

        {/* Trust Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustFeatures.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className={`p-6 bg-white rounded-3xl border border-slate-100 hover:border-slate-200 shadow-sm relative overflow-hidden group`}
              >
                {/* Visual bubble detail indicator */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-slate-50 rounded-bl-full group-hover:bg-sky-50 transition-colors -z-10"></div>

                <div className={`w-12 h-12 rounded-2xl ${feat.color} border flex items-center justify-center mb-5 transition-transform group-hover:scale-110 shadow-inner`}>
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="font-display font-bold text-slate-800 text-[15px] sm:text-base group-hover:text-sky-600 transition-colors leading-snug">
                  {feat.title}
                </h3>

                <p className="text-slate-500 text-xs sm:text-[13px] mt-2.5 leading-relaxed">
                  {feat.description}
                </p>

                <div className="mt-4 flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 w-fit px-2 py-0.5 rounded-md">
                  <CheckCircle className="w-3.5 h-3.5 fill-current" />
                  <span>Verified Standard</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
