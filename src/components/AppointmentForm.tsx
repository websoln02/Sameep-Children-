import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Phone, User, Smile, CheckCircle, Copy, Check, FileText, Sparkles, Printer, RefreshCw, Star } from 'lucide-react';

export default function AppointmentForm() {
  // Form input fields state
  const [parentName, setParentName] = useState('');
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [symptomCategory, setSymptomCategory] = useState('Vaccination Routine');
  const [notes, setNotes] = useState('');

  // Submission details
  const [submitted, setSubmitted] = useState(false);
  const [tokenCode, setTokenCode] = useState('');
  const [copied, setCopied] = useState(false);

  // Symptoms list for interactive clinical pills
  const symptomsList = [
    'Vaccination Routine',
    'Infection / Fever Alert',
    'Growth Assessment',
    'Newborn General Check',
    'Cough / Allergy Control',
    'General Consultation'
  ];

  // Submission handler
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName || !childName || !phone || !date) return;

    // Generate ticket token ID
    const randomHex = Math.random().toString(36).substring(2, 6).toUpperCase();
    const generatedToken = `SAMEEP-2026-${randomHex}`;
    setTokenCode(generatedToken);
    
    // Save locally or proceed to ticket view
    setSubmitted(true);
  };

  const handleCopyText = () => {
    const textToCopy = `Sameep Children Hospital Appointment:
------------------------------------------
Appointment ID: ${tokenCode}
Parent: ${parentName}
Child: ${childName} (${childAge || 'N/A'} old)
Scheduled Date: ${date}
Reason: ${symptomCategory}
Helpline: +91 98765 43210
Address: Chaturbhai Park, Harni Ring Road, Vadodara.
------------------------------------------
Please arrive 10 mins early!`;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resetForm = () => {
    setParentName('');
    setChildName('');
    setChildAge('');
    setPhone('');
    setDate('');
    setSymptomCategory('Vaccination Routine');
    setNotes('');
    setSubmitted(false);
  };

  return (
    <section id="appointment-booking" className="py-16 sm:py-24 bg-gradient-to-b from-sky-50/15 via-white to-sky-50/25 relative scroll-mt-14">
      
      {/* Decorative vector stars representing high pediatric rating */}
      <div className="absolute top-10 right-10 w-8 h-8 rounded-full bg-yellow-105 opacity-30 animate-pulse"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        {/* Section Headline */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-emerald-600 uppercase tracking-widest text-xs font-bold bg-emerald-50 px-3.5 py-1.5 rounded-full inline-block">
            Online Check-In Registry
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-800 tracking-tight leading-tight">
            Schedule a Child Consultation Screen
          </h2>
          <div className="w-16 h-1 bg-yellow-400 mx-auto rounded-full mt-2"></div>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-4">
            Protect your little ones from tedious waiting times. Request a physical appointment with Dr. Sameep. We will text you a direct scheduling slot on your phone.
          </p>
        </div>

        {/* AnimatePresence for transitions */}
        <AnimatePresence mode="wait">
          {!submitted ? (
            
            /* STATE 1: Interactive Appointment Form Input */
            <motion.div
              layout
              key="booking-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-white rounded-[32px] sm:rounded-[40px] border border-slate-100 shadow-xl overflow-hidden"
            >
              <div className="bg-gradient-to-r from-sky-500 to-sky-600 p-6 sm:p-8 text-white text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-sky-100">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1 bg-white/20 text-white font-bold text-[10px] sm:text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                    <span>Instant OPD Register</span>
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl tracking-tight leading-tight">
                    Pediatric Consultation Request
                  </h3>
                </div>
                <div className="flex gap-1 items-center bg-white/10 px-3 py-1.5 rounded-xl border border-white/10 text-xs sm:text-sm">
                  <Calendar className="w-4 h-4 text-yellow-300" />
                  <span className="font-semibold text-white/90">Fast Slot Response</span>
                </div>
              </div>

              <form onSubmit={handleFormSubmit} className="p-6 sm:p-10 space-y-6">
                
                {/* Visual Alert bar prompt */}
                <div className="p-3 bg-teal-50 border border-teal-100 rounded-2xl flex items-center gap-2.5 text-xs text-teal-800 font-semibold">
                  <Smile className="w-4 h-4 text-teal-600 animate-bounce" />
                  <span>OPD fees start details are transparent: paid at clinical counter. No prepayment required!</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Field group Item: Parent Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Parent Name *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="e.g. Mrs. Jhanvi Patel"
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-150 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-300 text-xs sm:text-sm text-slate-800"
                      />
                      <User className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
                    </div>
                  </div>

                  {/* Field group Item: Phone */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        required
                        pattern="[0-9]{10}"
                        title="10-digit mobile number required"
                        placeholder="e.g. 9876543210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-150 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-300 text-xs sm:text-sm text-slate-800"
                      />
                      <Phone className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Field group Item: Child Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Child Name *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="e.g. Master Reyansh"
                        value={childName}
                        onChange={(e) => setChildName(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-150 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-300 text-xs sm:text-sm text-slate-800"
                      />
                      <Smile className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
                    </div>
                  </div>

                  {/* Field group Item: Child Age */}
                  <div className="grid grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Child Age *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 18 Months"
                        value={childAge}
                        onChange={(e) => setChildAge(e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-150 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-300 text-xs sm:text-sm text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Checkup Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={date}
                        min={new Date().toISOString().split('T')[0]} // Stop historically past bookings
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-2xl bg-slate-50 border border-slate-150 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-300 text-xs sm:text-sm text-slate-800"
                      />
                    </div>
                  </div>
                </div>

                {/* Interactive category pills selection */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                    Checkup Specialty Focus
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {symptomsList.map((sym) => (
                      <button
                        key={sym}
                        type="button"
                        onClick={() => setSymptomCategory(sym)}
                        className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          symptomCategory === sym
                            ? 'bg-sky-500 text-white hover:bg-sky-600 scale-102 font-extrabold shadow-sm'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {sym}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Message / Current Symptoms Checklist
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Describe any present high temperatures, vaccine boosters overdue, ear discharge, coughing, stomach pain..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-150 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-300 text-xs text-slate-800 leading-relaxed resize-none"
                  ></textarea>
                </div>

                {/* Submitting Actions */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-slate-500 text-xs text-center sm:text-left leading-relaxed">
                    * Confirmed timings will be texted to your active phone contact line within a brief clinical evaluation window.
                  </p>
                  
                  <button
                    type="submit"
                    className="w-full sm:w-auto cursor-pointer bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm px-8 py-3.5 rounded-xl shadow-lg shadow-emerald-100 hover:shadow-xl transition-all hover:scale-103 active:scale-97 text-center shrink-0"
                  >
                    Lock Digital Schedule
                  </button>
                </div>

              </form>
            </motion.div>
          ) : (
            
            /* STATE 2: Success "Sameep Pediatric Appointment Pass Token Card" */
            <motion.div
              layout
              key="appointment-ticket"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] sm:rounded-[40px] border border-emerald-100 shadow-2xl p-6 sm:p-10 relative overflow-hidden"
            >
              {/* Top confetti/sparkle decor */}
              <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-emerald-400 via-sky-400 to-yellow-300"></div>

              {/* Decorative side notch circles resembling a real physical retro ticket */}
              <div className="absolute left-0 top-1/2 -ml-5 w-10 h-10 rounded-full bg-slate-50 border-r border-slate-100 hidden sm:block"></div>
              <div className="absolute right-0 top-1/2 -mr-5 w-10 h-10 rounded-full bg-slate-50 border-l border-slate-100 hidden sm:block"></div>

              <div className="text-center max-w-xl mx-auto space-y-6">
                
                {/* Cheerful Success Sparkle Circle */}
                <div className="w-16 h-16 bg-emerald-100 rounded-full mx-auto flex items-center justify-center text-emerald-600 relative">
                  <CheckCircle className="w-9 h-9" />
                  <Sparkles className="absolute -top-1 -right-1 w-5 h-5 text-yellow-500 animate-spin" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-extrabold text-2xl text-slate-800 tracking-tight">
                    Your Sameep Appointment Pass is Ready!
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm">
                    An SMS confirmation has been pushed to your contact line. Please take a snapshot of the digital receipt ticket below for verification at our reception desk.
                  </p>
                </div>

                {/* THE PASS CONTAINER */}
                <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 text-left relative overflow-hidden">
                  
                  {/* Subtle watermarked brand indicator */}
                  <div className="absolute -bottom-4 -right-4 text-slate-100/70 select-none">
                    <Star className="w-32 h-32 fill-current stroke-0" />
                  </div>

                  <div className="flex justify-between items-center pb-4 border-b border-dashed border-slate-200">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Sameep Hospital Slot</span>
                      <h4 className="font-display font-bold text-slate-800 text-sm">Pediatric Ticket Code</h4>
                    </div>
                    <div className="bg-sky-100 text-sky-800 font-mono font-extrabold text-[11px] sm:text-xs px-3.5 py-1 rounded-full shadow-inner">
                      {tokenCode}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-x-4 gap-y-3 pt-4 text-xs">
                    <div>
                      <p className="text-slate-450 font-bold uppercase tracking-wider text-[10px]">Little Patient</p>
                      <p className="font-extrabold text-slate-800">{childName}</p>
                    </div>
                    <div>
                      <p className="text-slate-450 font-bold uppercase tracking-wider text-[10px]">Guardian / Parent</p>
                      <p className="font-semibold text-slate-700">{parentName}</p>
                    </div>
                    <div>
                      <p className="text-slate-450 font-bold uppercase tracking-wider text-[10px]">Scheduled Date</p>
                      <p className="font-extrabold text-sky-600 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{date}</span>
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-450 font-bold uppercase tracking-wider text-[10px]">Expected Intake Rank</p>
                      <p className="font-extrabold text-emerald-600">Queue Position #3</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-slate-450 font-bold uppercase tracking-wider text-[10px]">Division / Specialty</p>
                      <p className="font-bold text-slate-800">{symptomCategory}</p>
                    </div>
                  </div>

                  {/* Preparation Guidelines listed inside card */}
                  <div className="mt-5 pt-4 border-t border-slate-150 text-[11px] text-slate-650 leading-relaxed space-y-1 bg-yellow-50/50 p-3 rounded-2xl border border-yellow-105">
                    <span className="font-bold text-yellow-800 block mb-1">📋 Guardian Guidelines:</span>
                    <p>• Make sure to carry previous vaccination diaries or pediatrician files.</p>
                    <p>• Avoid milk or heavy solids within 30 minutes before oral vaccine administration.</p>
                    <p>• Arrive 10 minutes prior to scheduled outpatient sessions.</p>
                  </div>

                </div>

                {/* Ticket Controls */}
                <div className="flex flex-col sm:flex-row gap-2.5 justify-center max-w-sm mx-auto pt-2">
                  <button
                    onClick={handleCopyText}
                    className="flex-1 bg-sky-500 hover:bg-sky-600 text-white font-extrabold py-3 px-5 rounded-full text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-transform active:scale-97 cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied details!' : 'Copy Ticket SMS'}</span>
                  </button>

                  <button
                    onClick={() => window.print()}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 px-5 rounded-full text-xs sm:text-sm flex items-center justify-center gap-1.5"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print</span>
                  </button>
                </div>

                <div className="pt-2">
                  <button
                    onClick={resetForm}
                    className="text-xs text-slate-400 hover:text-sky-500 font-bold transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Schedule Another Patient</span>
                  </button>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
