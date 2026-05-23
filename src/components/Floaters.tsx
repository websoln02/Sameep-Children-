import React, { useState } from 'react';
import { Phone, Calendar, MapPin, X, MessageSquare, HeartPulse, Send, Smile, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FloatersProps {
  onBookClick: () => void;
  onEmergencyClick: () => void;
}

export default function Floaters({ onBookClick, onEmergencyClick }: FloatersProps) {
  const [showWS, setShowWS] = useState(false);
  const [wsMessage, setWsMessage] = useState('');
  const [wsSuccess, setWsSuccess] = useState(false);

  const handleWSSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wsMessage) return;

    // Simulate WhatsApp redirect or success state
    setWsSuccess(true);
    setTimeout(() => {
      setWsSuccess(false);
      setShowWS(false);
      setWsMessage('');
    }, 3000);
  };

  const addressQuery = "Sameep+Children+Hospital,Chaturbhai+Park,Harni+Warasiya+Ring+Rd,Premdas+Nagar,Bapunagar,Vadodara,Gujarat+390006";

  return (
    <>
      {/* 1. FLOATING EMERGENCY SOS - Shakes slightly to draw parent attention during crisis */}
      <div className="fixed bottom-24 left-4 z-40 hidden sm:block">
        <motion.button
          onClick={onEmergencyClick}
          id="float-emergency-call"
          animate={{ rotate: [0, -3, 3, -3, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, repeatDelay: 1 }}
          className="bg-red-500 hover:bg-red-600 text-white font-extrabold p-3.5 rounded-full shadow-2xl flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all cursor-pointer group border-2 border-white/20"
        >
          <HeartPulse className="w-5.5 h-5.5 text-white animate-pulse" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap text-xs font-black uppercase tracking-wider">
            Emergency SOS
          </span>
        </motion.button>
      </div>

      {/* 2. CHAT/WHATSAPP FLOATER - Cheerful bottom right chat container */}
      <div className="fixed bottom-24 right-4 z-40 hidden sm:block">
        {!showWS ? (
          <motion.button
            onClick={() => setShowWS(true)}
            id="float-whatsapp-trigger"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center gap-1.5 cursor-pointer relative"
          >
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-300 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-yellow-400"></span>
            </span>
            <MessageSquare className="w-6 h-6" />
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            className="bg-white rounded-3xl w-72 border border-slate-100 shadow-2xl overflow-hidden text-xs text-slate-800"
          >
            {/* Header */}
            <div className="bg-emerald-500 p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-emerald-100 font-bold shadow-inner">
                  <Smile className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-sm tracking-tight leading-none">Pediatric Helpdesk</h4>
                  <p className="text-[9px] text-emerald-100 font-semibold mt-0.5">Online Support Desk</p>
                </div>
              </div>
              <button
                onClick={() => setShowWS(false)}
                className="text-white/80 hover:text-white p-1 rounded-full cursor-pointer hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Inner Content */}
            <div className="p-4 space-y-3 bg-slate-50 min-h-[120px] max-h-[220px] overflow-y-auto">
              <div className="bg-white rounded-2xl p-3 border border-slate-100 shadow-xs leading-relaxed text-slate-700">
                ⭐ Hello! Welcome to Sameep Children Hospital. Do you need assistance scheduling raw immunization clinics or pediatric fever review slots today?
              </div>
              
              <AnimatePresence>
                {wsSuccess && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-emerald-50 text-emerald-800 border-emerald-100 border p-2 rounded-xl text-[10px] sm:text-xs text-center font-bold"
                  >
                    🚀 Forwarding to WhatsApp Support desk...
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Form */}
            <form onSubmit={handleWSSubmit} className="p-3 border-t border-slate-100 bg-white flex gap-1.5">
              <input
                type="text"
                required
                placeholder="Type vaccine or fever inquiry..."
                value={wsMessage}
                onChange={(e) => setWsMessage(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-1 focus:ring-emerald-300"
              />
              <button
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-600 text-white p-2.5 rounded-xl transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </div>

      {/* 3. MOBILE BOTTOM ACTION BAR - Sticky pinned bottom grid for mobile users (below sm/540px screens) */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-sky-100 px-4 py-2 flex justify-between items-center gap-2.5 shadow-xl">
        <a
          href="tel:+919876543210"
          className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-[11px] py-3 px-1 rounded-xl shadow-xs text-center flex items-center justify-center gap-1 hover:scale-102 transition-transform"
        >
          <Phone className="w-3.5 h-3.5 text-white" />
          <span>Call OPD</span>
        </a>

        <button
          onClick={onBookClick}
          className="flex-1.5 bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-[11px] py-3 px-1 rounded-xl shadow-md text-center flex items-center justify-center gap-1 hover:scale-102 transition-transform cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5 text-white/95" />
          <span>Book Slot</span>
        </button>

        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${addressQuery}`}
          target="_blank"
          rel="noreferrer"
          className="flex-1 bg-sky-50 text-sky-600 border border-sky-100 font-bold text-[11px] py-3 px-1 rounded-xl text-center flex items-center justify-center gap-1 hover:scale-102 transition-transform"
        >
          <MapPin className="w-3.5 h-3.5 text-sky-500 fill-sky-200" />
          <span>Directions</span>
        </a>
      </div>
    </>
  );
}
