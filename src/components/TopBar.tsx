import React, { useState, useEffect } from 'react';
import { Phone, Clock, Star, MapPin, Sparkles } from 'lucide-react';

interface TopBarProps {
  onBookClick: () => void;
  onEmergencyClick: () => void;
}

export default function TopBar({ onBookClick, onEmergencyClick }: TopBarProps) {
  const [isOpen, setIsOpen] = useState(true);

  // Determine if open based on real 2026 local time or general pediatric hours
  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const hours = now.getHours();
      const day = now.getDay();
      
      // Sunday closed, weekday morning: 9 AM-12 PM, evening: 5 PM-8:30 PM
      if (day === 0) {
        setIsOpen(false);
      } else {
        const morningOpen = hours >= 9 && hours < 12;
        const eveningOpen = hours >= 17 && hours < 21;
        setIsOpen(morningOpen || eveningOpen);
      }
    };
    checkStatus();
    const interval = setInterval(checkStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-r from-sky-600 via-sky-500 to-teal-500 text-white text-xs sm:text-sm py-2 px-4 shadow-sm z-50 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
        
        {/* Left Side: Gujrati Badge & Welcome Text */}
        <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start">
          <div className="bg-yellow-300 text-sky-900 font-bold px-2 py-0.5 rounded-full text-[11px] sm:text-xs animate-pulse flex items-center gap-1 shadow-sm">
            <Sparkles className="w-3 h-3 text-red-500" />
            <span>મહત્વપૂર્ણ</span>
          </div>
          <span className="font-semibold tracking-wide">
            સમીપ ચિલ્ડ્રન હોસ્પિટલ
          </span>
          <span className="hidden sm:inline text-white/80">|</span>
          <span className="flex items-center gap-1 text-white/90">
            <MapPin className="w-3.5 h-3.5 text-yellow-300" />
            Trusted Pediatric Care on Harni Ring Rd, Vadodara
          </span>
        </div>

        {/* Right Side: Quick info, indicators & emergency support */}
        <div className="flex items-center gap-4 flex-wrap justify-center font-medium">
          {/* Working hours with relative color code */}
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-yellow-200" />
            <span>Shifts: 9 AM-12 PM & 5 PM-8:30 PM</span>
            <span className="inline-flex items-center gap-1 ml-1">
              <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-green-300 animate-ping' : 'bg-yellow-400'}`}></span>
              <span className="text-[11px] text-white/90">{isOpen ? 'Open Now' : 'Closed or On Call'}</span>
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-1 text-yellow-100">
            <Star className="w-3.5 h-3.5 fill-current text-yellow-300" />
            <span className="text-sm font-semibold text-white">4.4 ★ (102 Reviews)</span>
          </div>

          <button
            onClick={onEmergencyClick}
            id="top-emergency-btn"
            className="bg-red-500 hover:bg-red-600 text-white font-bold px-3 py-1 rounded-full flex items-center gap-1.5 transition-all text-xs hover:scale-105 active:scale-95 shadow-md cursor-pointer"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            <span>Emergency SOS</span>
          </button>
        </div>
      </div>
    </div>
  );
}
