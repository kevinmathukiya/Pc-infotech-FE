"use client";

import React, { useState, useEffect } from "react";
import { branchService, IBranch } from "../../lib/api";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { 
  Sparkles, 
  MapPin, 
  Phone, 
  Clock, 
  CheckCircle2, 
  Navigation, 
  ShieldCheck 
} from "lucide-react";

export default function LocationsPage() {
  const router = useRouter();
  const [branches, setBranches] = useState<IBranch[]>([]);
  const [activeState, setActiveState] = useState<string>("All");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const isLoggedIn = !!localStorage.getItem("userName");
    if (!isLoggedIn) {
      e.preventDefault();
      sessionStorage.setItem("redirectAfterLogin", window.location.pathname);
      router.push("/auth");
    }
  };

  // Dynamically extract states from branches list
  const availableStates = React.useMemo(() => {
    const statesSet = new Set<string>();
    branches.forEach((b) => {
      if (b.state) {
        // Capitalize state name nicely, e.g., Gujarat, Maharashtra
        const stateFormatted = b.state.charAt(0).toUpperCase() + b.state.slice(1).toLowerCase();
        statesSet.add(stateFormatted);
      }
    });
    return ["All", ...Array.from(statesSet)];
  }, [branches]);

  useEffect(() => {
    let active = true;
    const fetchBranches = async () => {
      setLoading(true);
      try {
        const response = await branchService.getAllBranches();
        if (active) {
          if (response.success) {
            setBranches(response.data.branches || []);
            setError(null);
          } else {
            setError(response.message || "Failed to load branch locations.");
          }
        }
      } catch (err: any) {
        if (active) {
          setError(err.message || "An error occurred while loading locations.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchBranches();

    return () => {
      active = false;
    };
  }, []);

  const filteredLocations = branches.filter((loc) => {
    return activeState === "All" || loc.state.toLowerCase() === activeState.toLowerCase();
  });

  const getWhatsAppLink = (loc: IBranch) => {
    const text = `Hello PC Infotech! 👋
I'm looking for HP/Canon service support for my device.
━━━━━━━━━━━━━━━━━━━━
📍 Location: ${loc.name} (${loc.city}, ${loc.state})
🏥 Center Type: ${getBranchTypeText(loc.branchType)}
━━━━━━━━━━━━━━━━━━━━
Please guide me with booking details or service availability. Thanks!`;
    return `https://wa.me/9925435034?text=${encodeURIComponent(text)}`;
  };

  const getBranchTypeText = (type: string) => {
    if (type === "head_office") return "Head Office";
    if (type === "branch_partner") return "Branch Partner";
    return "Partner Network";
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
            {availableStates.map((st) => (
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

        {/* Loading / Error States */}
        {loading ? (
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto animate-pulse">
            {[1, 2].map((n) => (
              <div key={n} className="glass-panel p-8 rounded-3xl bg-white dark:bg-slate-900/50 space-y-4">
                <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-1/3" />
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-2/3" />
                <div className="h-16 bg-slate-200 dark:bg-slate-800 rounded-2xl w-full" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="glass-panel p-8 rounded-3xl border border-red-200 dark:border-red-900/40 bg-red-50/50 dark:bg-red-950/10 text-center max-w-lg mx-auto">
            <h3 className="text-sm font-bold text-red-600 dark:text-red-400">Failed to Load Locations</h3>
            <p className="text-xs text-slate-500 mt-2 font-semibold">{error}</p>
          </div>
        ) : (
          /* Locations Grid */
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <AnimatePresence mode="popLayout">
              {filteredLocations.map((loc) => (
                <motion.div
                  key={loc._id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className={`glass-panel p-8 rounded-3xl border bg-white dark:bg-slate-900/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between relative overflow-hidden ${
                    loc.branchType === "head_office"
                      ? "border-brand-blue/30 dark:border-brand-red/30 shadow-md"
                      : "border-slate-200/50 dark:border-slate-800/80"
                  }`}
                >
                  {/* Visual Accent for Head Office */}
                  {loc.branchType === "head_office" && (
                    <div className="absolute top-0 right-0 w-24 h-24 bg-brand-red/5 rounded-bl-full pointer-events-none" />
                  )}

                  <div>
                    {/* Card Header */}
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 leading-tight">
                          <MapPin className="w-5 h-5 text-brand-red shrink-0" />
                          <span>{loc.name}</span>
                        </h3>
                        <span className="text-[10px] uppercase font-bold text-slate-400 block mt-1 tracking-widest">
                          {loc.state} Region
                        </span>
                      </div>

                      <span
                        className={`text-[9px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider shrink-0 ${
                          loc.branchType === "head_office"
                            ? "bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 dark:text-brand-red"
                            : loc.branchType === "branch_partner"
                            ? "bg-green-500/10 text-green-600"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {getBranchTypeText(loc.branchType)}
                      </span>
                    </div>

                    {/* Details Block */}
                    <div className="space-y-4">
                      {/* Address */}
                      <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                        <span className="text-[10px] text-slate-400 font-bold block mb-1 uppercase tracking-wider">
                          Address Detail
                        </span>
                        {loc.address}, {loc.city}, {loc.state} - {loc.pincode}
                      </div>

                      {/* Phone */}
                      <div className="flex gap-2 items-center text-xs text-slate-700 dark:text-slate-200 font-bold">
                        <Phone className="w-4 h-4 text-brand-blue shrink-0" />
                        <span>{loc.phoneNumber}</span>
                      </div>

                      {/* Working Hours */}
                      <div className="flex gap-2 items-center text-xs text-slate-500 dark:text-slate-400 font-medium">
                        <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>{loc.workingHours}</span>
                      </div>

                      {/* Special Scope / Notes */}
                      <div className="p-4 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800/80 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        <span className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider text-[10px]">
                          <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
                          <span>Support Scope</span>
                        </span>
                        {loc.supportScope}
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
                      {loc.googleMapUrl && (
                        <a
                          href={loc.googleMapUrl}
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
                        onClick={handleWhatsAppClick}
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
        )}
      </section>
    </div>
  );
}
