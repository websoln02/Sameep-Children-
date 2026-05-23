import React from 'react';
import { Mail, Phone, MapPin, Clock, Activity, Heart, ArrowUp } from 'lucide-react';

export default function Footer() {
  
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: 'Home Care', href: '#home' },
    { name: 'About Sameep', href: '#about' },
    { name: 'Pediatric Services', href: '#services' },
    { name: 'Why Families Trust Us', href: '#why-us' },
    { name: 'Healthcare Programs', href: '#programs' },
    { name: 'Wellness Corner Board', href: '#blog' },
    { name: 'Hospital Interior FAQ', href: '#faq' },
  ];

  const servicesLinks = [
    { name: 'Newborn Support Care', href: '#services' },
    { name: 'Vaccination Programs', href: '#programs' },
    { name: 'Fever & Infection Care', href: '#services' },
    { name: 'Child Nutrition & Growth', href: '#principles' },
    { name: 'Allergy & Asthma Rescue', href: '#services' },
    { name: 'Child Wellness Screen', href: '#programs' }
  ];

  return (
    <footer id="footer-section" className="bg-slate-900 text-slate-400 py-12 sm:py-16 pb-24 sm:pb-16 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Top visual separator and scroll top tool */}
        <div className="flex justify-between items-center pb-8 border-b border-slate-800 mb-10 gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-sky-500/10 flex items-center justify-center text-sky-400">
              <Activity className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="font-display font-medium text-white text-base tracking-tight">Sameep Children Hospital</span>
              <p className="text-[10px] text-slate-500">સમીપ ચિલ્ડ્રન હોસ્પિટલ • Vadodara, Gujarat</p>
            </div>
          </div>

          <button
            onClick={handleScrollTop}
            className="p-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-750 text-white font-bold text-xs flex items-center gap-1 cursor-pointer transition-colors"
            title="Scroll back to top of the hospital website"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Quick Lists columns structure */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Main Hospital Introduction block column */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Sameep Children Hospital is a highly-rated pediatric clinic on Harni Ring Road, Vadodara. Our mission is to combine top-tier clinical medicine with compassion, playfulness, and family comfort.
            </p>

            <div className="text-xs space-y-2 pt-2 text-slate-400 font-medium">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Chaturbhai Park, Harni Ring Rd, Vadodara, Gujarat 390006</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>OPD: +91 98765 43210</span>
              </p>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-3.5">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">Hospital Navigation</h4>
            <ul className="space-y-2 text-xs">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="hover:text-sky-400 transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services Links Column */}
          <div className="md:col-span-3 space-y-3.5">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">Pediatric Focus</h4>
            <ul className="space-y-2 text-xs">
              {servicesLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="hover:text-teal-400 transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Working Shift Info block */}
          <div className="md:col-span-2 space-y-3.5">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">OPD Duty Status</h4>
            <div className="text-xs space-y-2.5">
              <div>
                <p className="text-white font-semibold">Morning Session:</p>
                <p className="text-slate-400 font-mono text-[11px] mt-0.5">09:00 AM – 12:00 PM</p>
              </div>
              <div>
                <p className="text-white font-semibold">Evening Session:</p>
                <p className="text-slate-400 font-mono text-[11px] mt-0.5">05:00 PM – 08:30 PM</p>
              </div>
              <div className="bg-slate-800 p-2 rounded-lg border border-slate-750">
                <span className="text-[10px] text-yellow-400 font-bold uppercase tracking-wider block">Sunday shift</span>
                <p className="text-[11px] text-slate-350 leading-tight">Close / On Call Emergency consult only.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Closing details with copyright disclaimer */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs gap-4">
          <p className="text-slate-500 font-medium text-center md:text-left">
            © {new Date().getFullYear()} Sameep Children Hospital • Vadodara, Gujarat. All Rights Reserved.
          </p>
          <div className="flex gap-4 text-slate-500 font-medium">
            <span className="flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-current animate-pulse" />
              <span>Caring for little smiles with safety standards.</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
