"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  MapPin, 
  Phone, 
  Clock, 
  CheckCircle2, 
  Navigation, 
  ShieldCheck 
} from "lucide-react";

interface ServiceCenter {
  id: string;
  city: string;
  state: "Gujarat" | "Maharashtra";
  type: "Head Office" | "Branch Partner" | "Partner Network";
  address: string;
  phone: string;
  hours: string;
  notes: string;
  mapUrl?: string;
}

const LOCATIONS: ServiceCenter[] = [
  // Gujarat
  {
    id: "surat-hq",
    city: "Surat (Head Office)",
    state: "Gujarat",
    type: "Head Office",
    address: "103, 104 Green Plaza, Near LP Savani School Circle, New Adajan Road, Surat 395009, Gujarat.",
    phone: "+91 99254 35034 / +91 84607 06458",
    hours: "10:00 AM - 8:00 PM (Monday - Saturday)",
    notes: "Main service laboratory. Complete logic-board repairing, fuser replacement, printhead flushing, and laptop micro-soldering upgrades.",
    mapUrl: "https://maps.google.com/?q=PC+Infotech+Green+Plaza+Adajan+Surat",
  },
  {
    id: "ahmedabad-branch",
    city: "Ahmedabad",
    state: "Gujarat",
    type: "Branch Partner",
    address: "302 Shangrila Arcade, Near Shyamal Cross Roads, Anand Nagar, Ahmedabad 380015.",
    phone: "+91 99254 35034",
    hours: "10:30 AM - 7:30 PM (Monday - Saturday)",
    notes: "Express HP & Canon printer diagnostics, doorstep keyboard replacements, and same-day toner refilling.",
    mapUrl: "https://maps.google.com/?q=Shyamal+Cross+Roads+Ahmedabad",
  },
  {
    id: "vadodara-branch",
    city: "Vadodara",
    state: "Gujarat",
    type: "Branch Partner",
    address: "G-12 Alkapuri Arcade, Near RC Dutt Road, Alkapuri, Vadodara 390007.",
    phone: "+91 99254 35034",
    hours: "10:30 AM - 7:30 PM (Monday - Saturday)",
    notes: "LaserJet formatter board troubleshooting, pickup/drop services, and original HP/Canon spare parts delivery.",
    mapUrl: "https://maps.google.com/?q=Alkapuri+Arcade+Vadodara",
  },
  {
    id: "rajkot-branch",
    city: "Rajkot",
    state: "Gujarat",
    type: "Branch Partner",
    address: "Shop 4, Star Chambers, Harihar Chowk, Yagnik Road, Rajkot 360001.",
    phone: "+91 99254 35034",
    hours: "10:30 AM - 7:30 PM (Monday - Saturday)",
    notes: "InkTank printhead flush, printer nozzle check, laptop battery replacements, and cooling fan servicing.",
    mapUrl: "https://maps.google.com/?q=Yagnik+Road+Rajkot",
  },
  // Maharashtra
  {
    id: "mumbai-partner",
    city: "Mumbai",
    state: "Maharashtra",
    type: "Partner Network",
    address: "108 Police Court Lane, Fort, Near Lamington Road, Mumbai 400001.",
    phone: "+91 99254 35034",
    hours: "11:00 AM - 8:00 PM (Monday - Saturday)",
    notes: "Express printer spares shipping center. Advanced laptop motherboard repairs and chip-level diagnostics.",
    mapUrl: "https://maps.google.com/?q=Lamington+Road+Mumbai",
  },
  {
    id: "pune-partner",
    city: "Pune",
    state: "Maharashtra",
    type: "Partner Network",
    address: "Flat 2, Deccan Gymkhana, Near Jangli Maharaj Road, Pune 411004.",
    phone: "+91 99254 35034",
    hours: "10:30 AM - 7:30 PM (Monday - Saturday)",
    notes: "On-site LaserJet servicing, office AMC configurations, and high-speed SSD upgrades.",
    mapUrl: "https://maps.google.com/?q=JM+Road+Pune",
  },
];

export default function LocationsPage() {
  const [activeState, setActiveState] = useState<"All" | "Gujarat" | "Maharashtra">("All");

  const filteredLocations = LOCATIONS.filter((loc) => {
    return activeState === "All" || loc.state === activeState;
  });

  const getWhatsAppLink = (loc: ServiceCenter) => {
    const text = `Hello PC Infotech! 👋
I'm looking for HP/Canon service support for my device.
━━━━━━━━━━━━━━━━━━━━
📍 Location: ${loc.city} (${loc.state})
🏥 Center Type: ${loc.type}
━━━━━━━━━━━━━━━━━━━━
Please guide me with booking details or service availability. Thanks!`;
    return `https://wa.me/9925435034?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#0b0f17] min-h-screen">
      {/* Hero Header */}
      <section className="relative py-16 bg-white dark:bg-[#080c12] border-b border-slate-200/50 dark:border-slate-800/50 overflow-hidden">
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-64 h-64 bg-brand-red/5 rounded-full filter blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-red/10 text-brand-red mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Multi-City Service Grid</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Authorized Standard Service Centers
          </h1>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            Locate a PC Infotech branch or partner service center near you. Providing comprehensive, certified diagnostics and original spare parts fittings for HP and Canon devices.
          </p>
        </div>
      </section>

      {/* Directory Section */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* State Toggle Selector */}
        <div className="flex justify-center mb-12">
          <div className="flex p-1.5 bg-slate-200/60 dark:bg-slate-900/60 rounded-2xl">
            {(["All", "Gujarat", "Maharashtra"] as const).map((st) => (
              <button
                key={st}
                onClick={() => setActiveState(st)}
                className={`px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeState === st
                    ? "bg-brand-blue text-white shadow-md dark:bg-brand-red"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                {st === "All" ? "All Regions" : st}
              </button>
            ))}
          </div>
        </div>

        {/* Locations Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <AnimatePresence>
            {filteredLocations.map((loc) => (
              <motion.div
                key={loc.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className={`glass-panel p-8 rounded-3xl border bg-white dark:bg-slate-900/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between relative overflow-hidden ${
                  loc.type === "Head Office"
                    ? "border-brand-blue/30 dark:border-brand-red/30 shadow-md"
                    : "border-slate-200/50 dark:border-slate-800/80"
                }`}
              >
                {/* Visual Accent for Head Office */}
                {loc.type === "Head Office" && (
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-red/5 rounded-bl-full pointer-events-none" />
                )}

                <div>
                  {/* Card Header */}
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-brand-red shrink-0" />
                        <span>{loc.city}</span>
                      </h3>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block mt-1 tracking-widest">
                        {loc.state} Region
                      </span>
                    </div>

                    <span
                      className={`text-[9px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider ${
                        loc.type === "Head Office"
                          ? "bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 dark:text-brand-red"
                          : loc.type === "Branch Partner"
                          ? "bg-green-500/10 text-green-600"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {loc.type}
                    </span>
                  </div>

                  {/* Details Block */}
                  <div className="space-y-4">
                    {/* Address */}
                    <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                      <span className="text-[10px] text-slate-400 font-bold block mb-1 uppercase tracking-wider">
                        Address Detail
                      </span>
                      {loc.address}
                    </div>

                    {/* Phone */}
                    <div className="flex gap-2 items-center text-xs text-slate-700 dark:text-slate-200 font-bold">
                      <Phone className="w-4 h-4 text-brand-blue shrink-0" />
                      <span>{loc.phone}</span>
                    </div>

                    {/* Working Hours */}
                    <div className="flex gap-2 items-center text-xs text-slate-500 dark:text-slate-400 font-medium">
                      <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>{loc.hours}</span>
                    </div>

                    {/* Special Scope / Notes */}
                    <div className="p-4 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800/80 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      <span className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider text-[10px]">
                        <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
                        <span>Support Scope</span>
                      </span>
                      {loc.notes}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-8 pt-4 border-t border-slate-200/40 dark:border-slate-800/40 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span>Active Center</span>
                  </div>

                  <div className="flex gap-2">
                    {loc.mapUrl && (
                      <a
                        href={loc.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-brand-blue dark:hover:border-brand-red text-slate-500 hover:text-brand-blue dark:hover:text-brand-red transition-all cursor-pointer"
                        title="View on Google Maps"
                      >
                        <Navigation className="w-4 h-4" />
                      </a>
                    )}
                    <a
                      href={getWhatsAppLink(loc)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-[#25d366] hover:bg-[#20ba5a] text-white text-xs font-bold shadow-md flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                    >
                      <span>Book Branch Support</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
