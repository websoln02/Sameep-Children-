import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, Phone, Heart, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavBarProps {
  onBookClick: () => void;
  activeSection: string;
}

export default function NavBar({ onBookClick, activeSection }: NavBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Programs', href: '#programs' },
    { name: 'App Tips', href: '#blog' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <nav
        id="main-nav-bar"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-2.5 border-b border-sky-100'
            : 'bg-white py-4 border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          
          {/* Logo Brand Title */}
          <div 
            onClick={() => handleLinkClick('#home')} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-sky-100 flex items-center justify-center text-sky-500 shadow-inner group-hover:scale-105 transition-transform">
              <Activity className="w-6 h-6 text-sky-500 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-display font-bold text-lg sm:text-xl text-slate-800 leading-tight">Sameep</span>
                <span className="text-teal-500 font-bold font-display text-lg sm:text-xl">Children</span>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-500 font-medium tracking-wide -mt-0.5">
                સમીપ ચિલ્ડ્રન હોસ્પિટલ • Vadodara
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-1.5 xxl:gap-4">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <button
                  key={item.name}
                  onClick={() => handleLinkClick(item.href)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium tracking-wide cursor-pointer transition-all duration-200 ${
                    isActive
                      ? 'bg-sky-50 text-sky-600 font-semibold'
                      : 'text-slate-600 hover:text-sky-600 hover:bg-slate-50'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Actions & Book CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="tel:+919000000000" // Quick clinical dial simulation
              className="px-3.5 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-600 text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call OPD</span>
            </a>
            <button
              onClick={onBookClick}
              id="nav-appointment-cta"
              className="bg-sky-500 hover:bg-sky-600 text-white font-extrabold px-6 py-2.5 rounded-full text-xs sm:text-sm flex items-center gap-1.5 transition-all shadow-lg shadow-sky-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-white/95" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Hamburguer Menu Trigger */}
          <div className="xl:hidden flex items-center gap-2">
            <button
              onClick={onBookClick}
              className="sm:hidden bg-sky-500 text-white px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm transition-transform active:scale-95 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book</span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-full text-slate-600 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6 text-slate-800" /> : <Menu className="w-6 h-6 text-slate-800" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer (AnimatePresence) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="xl:hidden bg-white border-b border-sky-100 sticky top-[57px] sm:top-[68px] z-30 shadow-lg overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 flex flex-col gap-2">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-1">Navigation Menu</p>
              <div className="grid grid-cols-2 gap-1.5">
                {navItems.map((item) => {
                  const isActive = activeSection === item.href.slice(1);
                  return (
                    <button
                      key={item.name}
                      onClick={() => handleLinkClick(item.href)}
                      className={`text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                        isActive
                          ? 'bg-sky-50 text-sky-600'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
              
              <div className="border-t border-slate-100 my-3 pt-3 flex flex-col sm:flex-row gap-2.5">
                <a
                  href="tel:+919000000000"
                  className="w-full text-center py-2.5 rounded-xl bg-emerald-50 text-emerald-600 font-bold text-sm flex items-center justify-center gap-2 border border-emerald-100"
                >
                  <Phone className="w-4 h-4" />
                  Call OPD Helpline
                </a>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onBookClick();
                  }}
                  className="w-full text-center py-2.5 rounded-xl bg-sky-500 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md shadow-sky-100"
                >
                  <Calendar className="w-4 h-4" />
                  Book Live Appointment
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
