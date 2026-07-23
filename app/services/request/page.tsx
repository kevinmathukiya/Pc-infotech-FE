"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  ChevronRight, 
  ChevronLeft, 
  Send, 
  CheckCircle, 
  Wrench, 
  User, 
  Phone, 
  MapPin, 
  Calendar 
} from "lucide-react";
import { getWhatsAppLink } from "@/lib/constants/contact";

function ServiceRequestForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";

  const [step, setStep] = useState(1);
  const [brand, setBrand] = useState("HP");
  const [deviceType, setDeviceType] = useState("laser-printer");
  const [modelNo, setModelNo] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [prefDate, setPrefDate] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleNext = () => {
    if (step === 1) {
      if (!modelNo.trim()) {
        setErrorMsg("Please enter the device model or serial number.");
        return;
      }
    } else if (step === 2) {
      if (!symptoms.trim()) {
        setErrorMsg("Please describe the symptoms/failure code.");
        return;
      }
    }
    setErrorMsg("");
    setStep(step + 1);
  };

  const handleBack = () => {
    setErrorMsg("");
    setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim() || !prefDate) {
      setErrorMsg("Please fill in all your contact details.");
      return;
    }
    setErrorMsg("");
    setSubmitted(true);
  };

  const getWhatsAppRequestLink = () => {
    const text = `Hello PC Infotech! 👋
I would like to submit a formal service request:
━━━━━━━━━━━━━━━━━━━━
🏢 Brand: ${brand}
🔌 Device: ${deviceType.toUpperCase()}
🔢 Model/Serial: ${modelNo}
⚠️ Symptom: ${symptoms}
━━━━━━━━━━━━━━━━━━━━
👤 Client: ${name}
📞 Mobile: ${phone}
📍 Address: ${address}
📅 Date: ${prefDate}
━━━━━━━━━━━━━━━━━━━━
Please confirm my booking slot. Thanks!`;
    return getWhatsAppLink(text);
  };

  return (
    <div className="glass-panel p-8 rounded-[32px] border border-slate-200/50 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/80 shadow-2xl relative min-h-[440px] flex flex-col justify-between">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-10 space-y-4"
          >
            <div className="w-14 h-14 bg-green-100 dark:bg-green-950/60 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto shadow-md">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">Request Booked!</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs mx-auto">
              Your service profile has been logged. Please click below to send all booking coordinates to our technical dispatch crew via WhatsApp.
            </p>
            <div className="pt-4 max-w-xs mx-auto">
              <a
                href={getWhatsAppRequestLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-xl bg-[#25d366] hover:bg-[#20ba5a] text-white font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-lg shadow-green-500/10 cursor-pointer"
              >
                <Send className="w-4.5 h-4.5" />
                <span>Dispatch to WhatsApp</span>
              </a>
            </div>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {/* Steps indicator */}
            <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-3">
              <span>Step {step} of 3</span>
              <span className="text-brand-blue dark:text-brand-red">
                {step === 1 ? "Device Details" : step === 2 ? "Symptoms" : "Contact Details"}
              </span>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-500 font-semibold">
                {errorMsg}
              </div>
            )}

            {/* STEP 1: Brand & Model Selection */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                    Choose Manufacturer
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {(["HP", "Canon"] as const).map((b) => (
                      <button
                        type="button"
                        key={b}
                        onClick={() => setBrand(b)}
                        className={`py-3.5 text-center text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                          brand === b
                            ? "bg-brand-blue text-white dark:bg-brand-red border-transparent"
                            : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        {b} Authorized
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                    Device Type
                  </label>
                  <select
                    value={deviceType}
                    onChange={(e) => setDeviceType(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-semibold focus:outline-none focus:border-brand-blue dark:focus:border-brand-red text-slate-700 dark:text-slate-200"
                  >
                    <option value="laser-printer">LaserJet Printer</option>
                    <option value="ink-printer">InkTank / Photo Printer</option>
                    <option value="laptop">Laptop Computer</option>
                    <option value="desktop">Desktop Computer PC</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                    Model Number / Serial Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. LaserJet M1005 / G3010 / Pavilion 15"
                    value={modelNo}
                    onChange={(e) => setModelNo(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-semibold focus:outline-none focus:border-brand-blue dark:focus:border-brand-red text-slate-700 dark:text-slate-200"
                  />
                </div>
              </motion.div>
            )}

            {/* STEP 2: Symptom Description */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                    What is the symptom/failure code?
                  </label>
                  <textarea
                    rows={6}
                    placeholder="e.g. Paper jam error on pickup, printhead color missing, laptop locks up on boot..."
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-semibold focus:outline-none focus:border-brand-blue dark:focus:border-brand-red text-slate-700 dark:text-slate-200 leading-normal"
                  />
                </div>
              </motion.div>
            )}

            {/* STEP 3: Contacts */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-semibold focus:outline-none focus:border-brand-blue dark:focus:border-brand-red text-slate-700 dark:text-slate-200"
                  />
                </div>

                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="tel"
                    placeholder="Contact Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-semibold focus:outline-none focus:border-brand-blue dark:focus:border-brand-red text-slate-700 dark:text-slate-200"
                  />
                </div>

                <div className="relative">
                  <MapPin className="absolute left-3.5 top-4.5 w-4 h-4 text-slate-400" />
                  <textarea
                    rows={2}
                    placeholder="Physical Address in Surat (for home pickup)"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-semibold focus:outline-none focus:border-brand-blue dark:focus:border-brand-red text-slate-700 dark:text-slate-200 leading-normal"
                  />
                </div>

                <div className="relative">
                  <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="date"
                    value={prefDate}
                    onChange={(e) => setPrefDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-semibold focus:outline-none focus:border-brand-blue dark:focus:border-brand-red text-slate-700 dark:text-slate-200"
                  />
                </div>
              </motion.div>
            )}

            {/* Controls */}
            <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between gap-4">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex items-center gap-1 py-2 px-4 rounded-xl border border-slate-200 dark:border-slate-800 font-bold text-xs text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center gap-1 py-2.5 px-5 bg-brand-blue dark:bg-brand-red text-white font-bold text-xs rounded-xl hover:bg-brand-blue-dark dark:hover:bg-brand-red-dark transition-colors cursor-pointer"
                >
                  <span>Continue</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="flex items-center gap-1.5 py-2.5 px-5 bg-brand-blue dark:bg-brand-red text-white font-bold text-xs rounded-xl hover:bg-brand-blue-dark dark:hover:bg-brand-red-dark transition-colors cursor-pointer"
                >
                  <span>Submit Request</span>
                  <Wrench className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ServiceRequestPage() {
  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#0b0f17] min-h-screen">
      
      {/* Visual Header */}
      <section className="relative py-14 bg-white dark:bg-[#080c12] border-b border-slate-200/50 dark:border-slate-800/50 overflow-hidden">
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-64 h-64 bg-brand-blue/5 rounded-full filter blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-red/10 text-brand-red mb-3">
            <Wrench className="w-3.5 h-3.5" />
            <span>Service Dispatch scheduling</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Schedule Hardware Support
          </h1>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            Fill out our technical booking request form. Our Surat dispatch team will verify component stock and schedule home pickup or technician visit.
          </p>
        </div>
      </section>

      {/* Booking Form Layout */}
      <section className="py-12 max-w-2xl mx-auto px-4 w-full flex-1">
        <Suspense fallback={
          <div className="text-center py-20 text-xs font-semibold text-slate-400">Loading form parameters...</div>
        }>
          <ServiceRequestForm />
        </Suspense>
      </section>
    </div>
  );
}
