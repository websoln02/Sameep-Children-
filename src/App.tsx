import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MapPin, X, HeartPulse, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

// Import Child Components
import TopBar from './components/TopBar';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import TrustBadge from './components/TrustBadge';
import Programs from './components/Programs';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import FAQ from './components/FAQ';
import AppointmentForm from './components/AppointmentForm';
import ContactLocation from './components/ContactLocation';
import BlogSection from './components/BlogSection';
import Floaters from './components/Floaters';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);

  // Smooth scroll helper for appointment booking section
  const handleScrollToBooking = () => {
    const target = document.getElementById('appointment-booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Smooth scroll helper for contact location section
  const handleScrollToContact = () => {
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Viewport observer to update active section in header links
  useEffect(() => {
    const sections = [
      'home',
      'about',
      'services',
      'why-us',
      'programs',
      'blog',
      'gallery',
      'faq',
      'contact'
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset checking

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F0F9FF] text-slate-800 font-sans selection:bg-sky-100 selection:text-sky-900 leading-relaxed overflow-x-hidden">
      
      {/* 1. Header Information Bar */}
      <TopBar 
        onBookClick={handleScrollToBooking} 
        onEmergencyClick={() => setIsEmergencyOpen(true)} 
      />

      {/* 2. Navigation bar header */}
      <NavBar 
        onBookClick={handleScrollToBooking} 
        activeSection={activeSection} 
      />

      {/* Main Sections Structure Wrapper */}
      <main className="relative">
        
        {/* Hero Banner Grid section */}
        <Hero 
          onBookClick={handleScrollToBooking} 
          onEmergencyClick={() => setIsEmergencyOpen(true)} 
          onContactClick={handleScrollToContact} 
        />

        {/* Informative About Sameep section */}
        <About />

        {/* Personalized children care specialties list section */}
        <Services onBookClick={handleScrollToBooking} />

        {/* Why Parents trust us indicators */}
        <TrustBadge />

        {/* Preventive checkup subscription programs list */}
        <Programs onBookClick={handleScrollToBooking} />

        {/* Helpful medical blogs and weaning corner tips */}
        <BlogSection />

        {/* Dynamic filterable reception tour gallery */}
        <Gallery />

        {/* Interactive OPD scheduling desk registry / pass visual */}
        <AppointmentForm />

        {/* Accordion parent query system */}
        <FAQ />

        {/* Embedded map locations and schedule coordinates */}
        <ContactLocation onBookClick={handleScrollToBooking} />

      </main>

      {/* 3. Footer summary links section */}
      <Footer />

      {/* 4. Floating widget panels assistance block (WhatsApp / SMS mobile triggers) */}
      <Floaters 
        onBookClick={handleScrollToBooking} 
        onEmergencyClick={() => setIsEmergencyOpen(true)} 
      />

      {/* 5. Emergency SOS Crisis Popup (AnimatePresence) */}
      <AnimatePresence>
        {isEmergencyOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            
            {/* Red alert overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEmergencyOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            ></motion.div>

            {/* Crisis Alert Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 25 }}
              className="bg-white rounded-[32px] max-w-lg w-full p-6 sm:p-8 shadow-2xl relative z-10 border-t-8 border-red-500 overflow-hidden"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2 text-red-650 font-black tracking-wide bg-red-50 px-3.5 py-1.5 rounded-full text-xs">
                  <AlertTriangle className="w-4 h-4 text-red-500 fill-current animate-pulse shrink-0" />
                  <span>EMERGENCY CLINICAL PROTOCOL</span>
                </div>
                <button
                  onClick={() => setIsEmergencyOpen(false)}
                  className="p-1 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 mb-6 text-center sm:text-left">
                <h3 className="font-display font-extrabold text-slate-950 text-xl sm:text-2xl leading-none">
                  Urgently Contacting Sameep Pediatric OPD
                </h3>
                <p className="text-slate-650 text-xs sm:text-sm">
                  If your toddler is running a sudden hazardous fever (102°F+), experiencing labored breathing, severe vomiting diarrhea, or accident ingestion, please leverage our direct emergency ring below:
                </p>

                {/* Big dial click action */}
                <div className="bg-red-50/70 border border-red-100 rounded-2xl p-5 text-center flex flex-col items-center justify-center gap-3">
                  <Phone className="w-8 h-8 text-red-500 animate-bounce" />
                  <div>
                    <span className="text-[10px] text-red-400 font-extrabold uppercase tracking-widest block">Direct SOS Hotlines</span>
                    <a
                      href="tel:+919876543210"
                      className="text-2xl sm:text-3xl font-black text-red-600 hover:text-red-700 select-all tracking-wide block transition-colors"
                    >
                      +91 98765 43210
                    </a>
                  </div>
                  <span className="text-[11px] text-red-500 font-bold block bg-white px-3 py-1 rounded-full border border-red-100">
                    🚑 Pediatricians are reachable 24/7 during emergency queries.
                  </span>
                </div>

                {/* Hospital direction aid locator guidelines */}
                <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4 text-xs space-y-2 text-left">
                  <span className="font-bold text-slate-800 block">🏥 Rapid Navigation directions:</span>
                  <p className="flex justify-between">
                    <span className="text-slate-500">Address:</span>
                    <span className="font-semibold text-slate-800">Harni - Warasiya Ring Road, Vadodara</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-slate-500">OPD landmark:</span>
                    <span className="font-semibold text-slate-800">Close to Chaturbhai Park area</span>
                  </p>
                </div>
              </div>

              {/* Close controls */}
              <div className="flex gap-2.5">
                <a
                  href={`tel:+919876543210`}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white font-extrabold text-xs sm:text-sm py-3 px-5 rounded-xl text-center shadow-md transition-transform hover:scale-103 active:scale-97 cursor-pointer"
                >
                  Dial Hotline Now
                </a>
                <button
                  onClick={() => setIsEmergencyOpen(false)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs sm:text-sm py-3 rounded-xl cursor-pointer"
                >
                  Close & Dismiss
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
