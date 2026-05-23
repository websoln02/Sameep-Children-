import React from 'react';
import { Mail, Phone, MapPin, Clock, Navigation, Calendar, ExternalLink, Smile } from 'lucide-react';

interface ContactLocationProps {
  onBookClick: () => void;
}

export default function ContactLocation({ onBookClick }: ContactLocationProps) {
  const addressQuery = "Sameep+Children+Hospital,Chaturbhai+Park,Harni+Warasiya+Ring+Rd,Premdas+Nagar,Bapunagar,Vadodara,Gujarat+390006";
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3690.6970710604473!2d73.2163914!3d22.327299099999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc57aa2fa0999%3A0xc3fa5beba7fbde16!2sSameep%20Children%20Hospital!5e0!3m2!1sen!2sin!4v1716442571212!5m2!1sen!2sin";

  return (
    <section id="contact" className="py-16 sm:py-24 bg-gradient-to-b from-transparent via-sky-50/10 to-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Headline */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-sky-600 uppercase tracking-widest text-xs font-bold bg-sky-50 px-3.5 py-1.5 rounded-full inline-block">
            Locate Our Hospital
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-800 tracking-tight leading-tight">
            Visit Sameep Children Hospital
          </h2>
          <div className="w-16 h-1 bg-teal-400 mx-auto rounded-full mt-2"></div>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-4">
            Conveniently situated in the heartbeat of the Harni – Warasiya Area of Vadodara. Our coordinates are extremely accessible with secure parent vehicle parking options.
          </p>
        </div>

        {/* Info Blocks + Map Frame row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Direct Info Drawer */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Quick Contact detail lists */}
            <div className="bg-white rounded-[32px] border border-slate-100 p-6 sm:p-8 shadow-md space-y-6">
              
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center text-sky-600 shrink-0 shadow-inner">
                  <MapPin className="w-5 h-5 text-sky-500" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800 text-sm sm:text-base">Hospital Address</h4>
                  <p className="text-slate-600 text-xs sm:text-sm mt-1.5 leading-relaxed">
                    Sameep Children Hospital,<br />
                    Chaturbhai Park, Harni - Warasiya Ring Rd,<br />
                    Premdas Nagar, Bapunagar, Vadodara, Gujarat 390006
                  </p>
                  <p className="text-[11px] text-teal-600 font-bold mt-1">📍 Landmark: Harni – Warasiya Ring Road Area</p>
                </div>
              </div>

              <div className="flex gap-4 items-start border-t border-slate-50 pt-5">
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 shrink-0 shadow-inner">
                  <Clock className="w-5 h-5 text-purple-500" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800 text-sm sm:text-base">Working Shifts & Hours</h4>
                  <div className="text-slate-600 text-xs sm:text-sm mt-1.5 space-y-1.5 font-medium">
                    <p className="flex justify-between">
                      <span>Mon – Sat Morning:</span>
                      <span className="font-bold text-slate-800">9:00 AM – 12:00 PM</span>
                    </p>
                    <p className="flex justify-between">
                      <span>Mon – Sat Evening:</span>
                      <span className="font-bold text-slate-800">5:00 PM – 8:30 PM</span>
                    </p>
                    <p className="flex justify-between text-rose-600 font-semibold bg-rose-50 px-2 py-0.5 rounded-md text-[11px]">
                      <span>Sunday Emergency:</span>
                      <span>On Call / Emergency OPD</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 items-start border-t border-slate-50 pt-5">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0 shadow-inner">
                  <Phone className="w-5 h-5 text-emerald-500" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-800 text-sm sm:text-base">Call OPD Registraton / SOS</h4>
                  <div className="flex flex-col gap-2 mt-2">
                    <a
                      href="tel:+919876543210"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-emerald-600 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 px-3.5 py-1.5 rounded-full w-fit cursor-pointer"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>+91 98765 43210</span>
                    </a>
                    <a
                      href="mailto:contact@sameephospital.com"
                      className="inline-flex items-center gap-1.5 text-xs text-slate-550 hover:text-sky-500 font-semibold"
                    >
                      <Mail className="w-3 h-3" />
                      <span>contact@sameephospital.com</span>
                    </a>
                  </div>
                </div>
              </div>

            </div>

            {/* Quick action triggers row inside column */}
            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${addressQuery}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-xs sm:text-sm py-3.5 px-6 rounded-2xl shadow-sm transition-transform hover:scale-103 active:scale-97 text-center flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4 text-white fill-current animate-pulse" />
                <span>Get Driving Route</span>
              </a>
              <button
                onClick={onBookClick}
                className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs sm:text-sm py-3.5 px-6 rounded-2xl shadow-lg shadow-emerald-100 transition-all hover:scale-103 active:scale-97 text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-white" />
                <span>Lock OPD Visit</span>
              </button>
            </div>

          </div>

          {/* Right Column: Google Map Embedded Frame */}
          <div className="lg:col-span-7 bg-white rounded-[35px] border border-slate-100 p-2.5 shadow-md overflow-hidden relative group">
            
            {/* Interactive maps frame element */}
            <div className="h-full min-h-[380px] sm:min-h-[440px] rounded-[28px] overflow-hidden relative">
              <iframe
                title="Sameep Children Hospital - Google Maps Location Locator"
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full grayscale-[5%] contrast-[105%] group-hover:scale-[1.005] duration-300"
              ></iframe>

              {/* Float map safety label */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-xs py-2 px-3.5 rounded-xl border border-sky-100 max-w-xs shadow-md">
                <div className="flex items-center gap-1 text-[11px] font-extrabold text-sky-600 uppercase tracking-widest leading-none">
                  <Smile className="w-3.5 h-3.5 animate-bounce text-sky-500" />
                  <span>Verified Vadodara Spot</span>
                </div>
                <p className="text-[10px] text-slate-500 font-medium mt-1">Sameep Children Hospital is located close to Chaturbhai Park intersection.</p>
              </div>

              {/* Expand maps direct icon */}
              <a
                href={`https://www.google.com/maps/place/Sameep+Children+Hospital/@22.327299,73.2163914,17z`}
                target="_blank"
                rel="noreferrer"
                className="absolute top-4 right-4 bg-white hover:bg-slate-50 p-2 rounded-xl border border-slate-200 shadow-sm transition-transform hover:scale-105 active:scale-95"
                title="Open in Google Maps Tab"
              >
                <ExternalLink className="w-4.5 h-4.5 text-slate-700" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
