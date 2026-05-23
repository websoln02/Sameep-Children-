import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '../data';
import { Service } from '../types';
import {
  Baby,
  Syringe,
  Thermometer,
  Apple,
  TrendingUp,
  Stethoscope,
  HeartPulse,
  Wind,
  Brain,
  ShieldAlert,
  ArrowRight,
  Sparkles,
  Calendar,
  X,
  CheckCircle2,
  Heart
} from 'lucide-react';

// Explicit mapping of icon string key to Lucide Icon components
const ICON_MAP: Record<string, React.ComponentType<any>> = {
  Baby,
  Syringe,
  Thermometer,
  Apple,
  TrendingUp,
  Stethoscope,
  HeartPulse,
  Wind,
  Brain,
  ShieldAlert
};

interface ServicesProps {
  onBookClick: () => void;
}

export default function Services({ onBookClick }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Background card color generator based on design theme mapping
  const getColorStyles = (color: string) => {
    switch (color) {
      case 'coral':
        return {
          bg: 'bg-rose-50 border-rose-100/80 hover:bg-rose-100/35',
          iconBg: 'bg-rose-100 text-rose-500',
          badge: 'bg-rose-100/85 text-rose-700',
          accent: 'text-rose-500'
        };
      case 'blue':
        return {
          bg: 'bg-sky-50 border-sky-100/80 hover:bg-sky-100/35',
          iconBg: 'bg-sky-100 text-sky-500',
          badge: 'bg-sky-100/85 text-sky-700',
          accent: 'text-sky-500'
        };
      case 'red':
        return {
          bg: 'bg-red-50 border-red-100/80 hover:bg-red-100/35',
          iconBg: 'bg-red-100 text-red-500',
          badge: 'bg-red-100/85 text-red-700',
          accent: 'text-red-500'
        };
      case 'yellow':
        return {
          bg: 'bg-amber-50 border-amber-100/80 hover:bg-amber-100/35',
          iconBg: 'bg-amber-100 text-amber-600',
          badge: 'bg-amber-100/85 text-amber-700',
          accent: 'text-amber-600'
        };
      case 'teal':
        return {
          bg: 'bg-teal-50 border-teal-100/80 hover:bg-teal-100/35',
          iconBg: 'bg-teal-100 text-teal-600',
          badge: 'bg-teal-100/85 text-teal-700',
          accent: 'text-teal-600'
        };
      case 'green':
      default:
        return {
          bg: 'bg-emerald-50 border-emerald-100/80 hover:bg-emerald-100/35',
          iconBg: 'bg-emerald-100 text-emerald-600',
          badge: 'bg-emerald-100/85 text-emerald-700',
          accent: 'text-emerald-600'
        };
    }
  };

  return (
    <section id="services" className="py-16 sm:py-24 bg-gradient-to-b from-transparent via-sky-50/20 to-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Headline */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-teal-600 uppercase tracking-widest text-xs font-bold bg-teal-50 px-3.5 py-1.5 rounded-full inline-block">
            Pediatric Specialties
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-800 tracking-tight leading-tight">
            Specialized Pediatric Healthcare Solutions
          </h2>
          <div className="w-16 h-1 bg-yellow-400 mx-auto rounded-full mt-2"></div>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-4">
            From essential baby checkups to urgent vaccination updates, explore our 10 primary child development services, planned for ultimate care and maximum warmth.
          </p>
        </div>

        {/* Services Cards Grid with staggered entry look */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {SERVICES.map((service, index) => {
            const IconComponent = ICON_MAP[service.iconName] || Stethoscope;
            const style = getColorStyles(service.color);

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5, scale: 1.01 }}
                onClick={() => setSelectedService(service)}
                className={`flex flex-col justify-between p-5 rounded-3xl border ${style.bg} transition-all duration-300 cursor-pointer shadow-xs group`}
              >
                <div>
                  {/* Dynamic icon round wrapper */}
                  <div className={`w-11 h-11 rounded-2xl ${style.iconBg} flex items-center justify-center mb-4 transition-transform group-hover:scale-110 shadow-inner`}>
                    <IconComponent className="w-5.5 h-5.5" />
                  </div>

                  <h3 className="font-display font-bold text-slate-800 text-[15px] sm:text-base leading-snug group-hover:text-sky-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-500 text-xs mt-2 line-clamp-3 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                  <span className={`${style.accent} flex items-center gap-1`}>
                    View Details
                  </span>
                  <ArrowRight className={`w-3.5 h-3.5 ${style.accent} transform group-hover:translate-x-1 transition-transform`} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Premium Appointment CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-sky-500 via-sky-600 to-teal-500 rounded-[35px] text-white p-8 sm:p-12 shadow-lg relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Subtle balloon graphic elements */}
          <div className="absolute top-0 right-0 w-44 h-44 bg-white/5 rounded-full -mr-10 -mt-10"></div>
          <div className="absolute bottom-0 left-10 w-24 h-24 bg-white/5 rounded-full -ml-5 -mb-5"></div>

          <div className="space-y-4 text-center md:text-left relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-1 bg-yellow-300 text-slate-900 px-3 py-1 rounded-full text-xs font-bold shadow-xs">
              <Sparkles className="w-3.5 h-3.5 fill-current" />
              <span>Sameep Live Assistance</span>
            </div>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight leading-tight">
              Looking for Painless Immunization or Pediatric Consultation?
            </h3>
            <p className="text-white/85 text-sm sm:text-base leading-relaxed">
              Skip lengthy wait times. Register child details online & instantly lock a dedicated OPD slot with the pediatric care team.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0 justify-center">
            <button
              onClick={onBookClick}
              className="bg-white hover:bg-sky-50 text-sky-600 font-extrabold text-sm px-8 py-3.5 rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer text-center"
            >
              Secure Online Slot
            </button>
            <a
              href="tel:+919000000000"
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2"
            >
              <HeartPulse className="w-4 h-4 text-red-300 fill-current" />
              <span>OPD Helpline</span>
            </a>
          </div>
        </div>

        {/* Detailed Service Explainer Drawer/Modal (AnimatePresence) */}
        <AnimatePresence>
          {selectedService && (
            <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
              {/* Overlay background */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedService(null)}
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
              ></motion.div>

              {/* Modal Body */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                transition={{ type: 'spring', damping: 25 }}
                className="bg-white rounded-[32px] max-w-lg w-full p-6 sm:p-8 shadow-2xl relative z-10 border border-slate-100 overflow-hidden"
              >
                {/* Floating graphic bubbles inside the service details */}
                <div className="absolute top-0 right-0 w-28 h-28 bg-sky-50 rounded-bl-[100px] -z-10"></div>

                <div className="flex justify-between items-start mb-6">
                  {/* Service badge styling */}
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getColorStyles(selectedService.color).badge}`}>
                    Pediatric Ward Division
                  </span>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="p-1.5 rounded-full text-slate-400 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5 text-slate-700" />
                  </button>
                </div>

                <div className="flex items-center gap-4 mb-5">
                  <div className={`w-12 h-12 rounded-2xl ${getColorStyles(selectedService.color).iconBg} flex items-center justify-center font-bold shadow-inner`}>
                    {React.createElement(ICON_MAP[selectedService.iconName] || Stethoscope, { className: 'w-6 h-6' })}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-800 text-lg sm:text-xl leading-tight">
                      {selectedService.title}
                    </h3>
                    <p className="text-teal-600 text-xs font-semibold">Sameep Children Hospital Care</p>
                  </div>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {selectedService.description}
                </p>

                {/* Scope points details inside the hospital clinic */}
                <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 mb-6 border border-slate-100">
                  <h4 className="font-display font-bold text-slate-700 text-xs sm:text-sm uppercase tracking-wider mb-3">
                    What this treatment covers:
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedService.details.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-xs sm:text-dash text-slate-600 font-medium">
                        <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Submitting link button drawer */}
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    onClick={() => {
                      setSelectedService(null);
                      onBookClick();
                    }}
                    className="w-full text-center py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-sky-100 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-white" />
                    <span>Schedule For This Care</span>
                  </button>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="w-full sm:w-1/3 text-center py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs sm:text-sm cursor-pointer"
                  >
                    Go Back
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
