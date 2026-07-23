"use client";

import React, { useState, useEffect, useMemo } from "react";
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
  ShieldCheck,
  Search,
  MessageSquare,
  Globe,
  Compass
} from "lucide-react";
import { getWhatsAppLink as getGlobalWhatsAppLink } from "@/lib/constants/contact";

export default function LocationsPage() {
  const router = useRouter();
  const [branches, setBranches] = useState<IBranch[]>([]);
  const [activeState, setActiveState] = useState<string>("All");
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeMobileTab, setActiveMobileTab] = useState<"list" | "map">("list");

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const isLoggedIn = !!localStorage.getItem("userName");
    if (!isLoggedIn) {
      e.preventDefault();
      sessionStorage.setItem("redirectAfterLogin", window.location.pathname);
      router.push("/auth");
    }
  };

  useEffect(() => {
    let active = true;
    const fetchBranches = async () => {
      setLoading(true);
      try {
        const response = await branchService.getAllBranches();
        if (active) {
          if (response.success) {
            const data = response.data.branches || [];
            setBranches(data);
            if (data.length > 0) {
              setSelectedBranchId(data[0]._id);
            }
            setError(null);
          } else {
            setError(response.message || "Failed to load branch locations.");
          }
        }
      } catch (err) {
        if (active) {
          const errMsg = err && typeof err === "object" && "message" in err
            ? String((err as { message: string }).message)
            : "An error occurred while loading locations.";
          setError(errMsg);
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

  // Dynamically extract states from branches list
  const availableStates = useMemo(() => {
    const statesSet = new Set<string>();
    branches.forEach((b) => {
      if (b.state) {
        const stateFormatted = b.state.charAt(0).toUpperCase() + b.state.slice(1).toLowerCase();
        statesSet.add(stateFormatted);
      }
    });
    return ["All", ...Array.from(statesSet)];
  }, [branches]);

  // Filters locations based on active tab and search query
  const filteredLocations = useMemo(() => {
    return branches.filter((loc) => {
      const matchesState = activeState === "All" || loc.state.toLowerCase() === activeState.toLowerCase();
      const matchesSearch = 
        loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (loc.pincode && String(loc.pincode).includes(searchQuery));
      return matchesState && matchesSearch;
    });
  }, [branches, activeState, searchQuery]);

  // Set the selected branch to the first item in the filtered list if the current selection is filtered out
  useEffect(() => {
    if (filteredLocations.length > 0) {
      const isSelectedFiltered = filteredLocations.some(l => l._id === selectedBranchId);
      if (!isSelectedFiltered) {
        setSelectedBranchId(filteredLocations[0]._id);
      }
    }
  }, [filteredLocations, selectedBranchId]);

  const activeBranch = useMemo(() => {
    return branches.find(b => b._id === selectedBranchId) || null;
  }, [branches, selectedBranchId]);

  const getWhatsAppLink = (loc: IBranch) => {
    const text = `Hello PC Infotech! 👋
I'm looking for HP/Canon service support for my device.
━━━━━━━━━━━━━━━━━━━━
📍 Location: ${loc.name} (${loc.city}, ${loc.state})
🏥 Center Type: ${getBranchTypeText(loc.branchType)}
━━━━━━━━━━━━━━━━━━━━
Please guide me with booking details or service availability. Thanks!`;
    return getGlobalWhatsAppLink(text);
  };

  const getBranchTypeText = (type: string) => {
    if (type === "head_office") return "Head Office";
    if (type === "branch_partner") return "Branch Partner";
    return "Partner Network";
  };

  // Safe Google Maps embed generator
  const getMapEmbedUrl = (loc: IBranch) => {
    const query = `${loc.name}, ${loc.address}, ${loc.city}, ${loc.state} - ${loc.pincode}`;
    return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  };

  const getGoogleMapUrl = (loc: IBranch) => {
    if (loc.googleMapUrl && loc.googleMapUrl !== "https://maps.google.com" && loc.googleMapUrl !== "https://maps.google.com/") {
      return loc.googleMapUrl;
    }
    const searchQuery = `${loc.name}, ${loc.address}, ${loc.city}, ${loc.state} - ${loc.pincode}`;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(searchQuery)}`;
  };

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#070b11] text-slate-950 dark:text-white min-h-screen transition-colors duration-300">
      {/* Dynamic Header Banner Background */}
      <section 
        className="relative py-16 bg-cover bg-center border-b border-slate-200 dark:border-white/10 overflow-hidden shrink-0"
        style={{ backgroundImage: "url('/image/locations_banner_bg.png')" }}
      >
        <div className="absolute inset-0 bg-slate-100/40 dark:bg-slate-950/80 pointer-events-none z-10" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center sm:text-left">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-slate-200/80 dark:bg-white/10 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-white/10 mb-3"
          >
            <Compass className="w-3.5 h-3.5 text-brand-blue dark:text-amber-400" />
            <span>Multi-City Service Grid</span>
          </motion.div>
          
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
            Our Service Center Locations
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-350 max-w-2xl leading-relaxed font-semibold">
            Click on any service location to view details and open the live Google Maps navigation. Find certified support networks for HP and Canon hardware.
          </p>
        </div>
      </section>

      {/* Main Locator Panel (Split Screen) */}
      <section className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col gap-6">
        
        {/* Mobile Segmented Tab Switcher */}
        <div className="lg:hidden flex p-1 bg-slate-200/60 dark:bg-slate-900/60 rounded-2xl border border-slate-350 dark:border-white/5 relative z-10 shrink-0">
          <button
            onClick={() => setActiveMobileTab("list")}
            className={`flex-1 py-2.5 text-center text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer relative z-10 ${
              activeMobileTab === "list"
                ? "text-slate-900 dark:text-white"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            <span>Branch List</span>
            {activeMobileTab === "list" && (
              <motion.span
                layoutId="activeMobileLocTab"
                className="absolute inset-0 bg-white dark:bg-slate-800 rounded-xl -z-10 shadow-sm border border-slate-200 dark:border-slate-700"
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
              />
            )}
          </button>
          <button
            onClick={() => setActiveMobileTab("map")}
            className={`flex-1 py-2.5 text-center text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer relative z-10 ${
              activeMobileTab === "map"
                ? "text-slate-900 dark:text-white"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            <span>Map & Details</span>
            {activeMobileTab === "map" && (
              <motion.span
                layoutId="activeMobileLocTab"
                className="absolute inset-0 bg-white dark:bg-slate-800 rounded-xl -z-10 shadow-sm border border-slate-200 dark:border-slate-700"
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
              />
            )}
          </button>
        </div>

        {loading ? (
          /* Loading State */
          <div className="grid lg:grid-cols-12 gap-8 h-[60vh] animate-pulse">
            <div className="lg:col-span-5 space-y-6">
              <div className="h-10 bg-slate-200 dark:bg-white/5 rounded-xl w-full" />
              <div className="h-6 bg-slate-200 dark:bg-white/5 rounded-full w-2/3" />
              <div className="space-y-4">
                {[1, 2].map(n => (
                  <div key={n} className="h-32 bg-slate-200 dark:bg-white/5 rounded-2xl w-full" />
                ))}
              </div>
            </div>
            <div className="lg:col-span-7 bg-slate-200 dark:bg-white/5 rounded-3xl h-full" />
          </div>
        ) : error ? (
          /* Error State */
          <div className="glass-panel p-10 rounded-[28px] border border-red-200 dark:border-red-500/20 bg-red-50/5 dark:bg-red-950/10 text-center max-w-md mx-auto my-12">
            <h3 className="text-lg font-bold text-red-650 dark:text-red-400">Failed to Load Locations</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 px-6 py-2.5 bg-brand-red hover:bg-brand-red/90 text-white text-xs font-bold rounded-xl transition-all"
            >
              Reload Page
            </button>
          </div>
        ) : (
          /* Split Grid Layout */
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Panel: Search, Region Tab, and Scrollable List */}
            <div className={`lg:col-span-5 flex flex-col max-h-[calc(100vh-230px)] lg:max-h-[750px] space-y-5 w-full ${activeMobileTab === "list" ? "flex" : "hidden lg:flex"}`}>
              
              {/* Search input and Region selector */}
              <div className="space-y-4 bg-white/80 dark:bg-slate-900/40 border border-slate-200 dark:border-white/5 rounded-3xl p-5 backdrop-blur-md shadow-sm">
                {/* Search box */}
                <div className="relative flex items-center">
                  <Search className="w-4 h-4 text-slate-400 dark:text-slate-450 absolute left-4 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by city, branch name, pincode..."
                    className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-white/10 hover:border-slate-350 dark:hover:border-white/20 focus:border-slate-400 dark:focus:border-white/30 text-xs font-bold outline-none text-slate-800 dark:text-white transition-all placeholder-slate-400 dark:placeholder-slate-500"
                  />
                </div>

                {/* Region selector pills */}
                <div className="flex gap-1.5 overflow-x-auto scrollbar-none py-1">
                  {availableStates.map((st) => (
                    <button
                      key={st}
                      onClick={() => setActiveState(st)}
                      className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer border ${
                        activeState === st
                          ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white shadow-sm"
                          : "bg-white dark:bg-slate-950/60 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/5 hover:text-slate-800 hover:border-slate-300 dark:hover:text-white dark:hover:border-white/15"
                      }`}
                    >
                      {st === "All" ? "All Regions" : st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrollable list of locations */}
              <div className="flex-1 overflow-y-auto pr-1 space-y-4 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-slate-200 dark:scrollbar-thumb-white/10">
                {filteredLocations.length === 0 ? (
                  <div className="text-center py-10 bg-white/40 dark:bg-slate-900/10 border border-slate-200 dark:border-white/5 rounded-2xl p-6">
                    <p className="text-slate-500 dark:text-slate-450 text-xs font-bold">No service branches match your filters.</p>
                  </div>
                ) : (
                  filteredLocations.map((loc) => {
                    const isSelected = loc._id === selectedBranchId;
                    const isHead = loc.branchType === "head_office";

                    return (
                      <div
                        key={loc._id}
                        onClick={() => {
                          setSelectedBranchId(loc._id);
                          if (typeof window !== "undefined" && window.innerWidth < 1024) {
                            setActiveMobileTab("map");
                          }
                        }}
                        className={`group p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between cursor-pointer relative overflow-hidden ${
                          isSelected
                            ? isHead
                              ? "bg-red-500/[0.03] border-red-500/40 shadow-lg shadow-red-500/5"
                              : "bg-sky-500/[0.03] border-sky-500/40 shadow-lg shadow-sky-500/5"
                            : "bg-white dark:bg-slate-900/30 border-slate-200/60 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-slate-900/50 hover:border-slate-300 dark:hover:border-white/15"
                        }`}
                      >
                        {/* Glow halo inside the selected card */}
                        {isSelected && (
                          <div 
                            className="absolute -top-12 -left-12 w-24 h-24 rounded-full filter blur-2xl opacity-20 pointer-events-none"
                            style={{ backgroundColor: isHead ? "#f25c54" : "#0096D6" }}
                          />
                        )}

                        <div className="space-y-3">
                          {/* Heading Title & Badge */}
                          <div className="flex justify-between items-start gap-4">
                            <div className="flex items-center gap-2.5">
                              <MapPin className={`w-4 h-4 ${isSelected ? "text-brand-blue dark:text-white" : "text-slate-400 dark:text-slate-450"}`} />
                              <h3 className="text-sm font-black text-slate-800 dark:text-white group-hover:text-slate-900 dark:group-hover:text-white leading-tight">
                                {loc.name}
                              </h3>
                            </div>
                            <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0 ${
                              isHead
                                ? "bg-red-500/10 dark:bg-red-500/20 text-red-650 dark:text-red-400 border border-red-500/20 dark:border-red-500/30"
                                : loc.branchType === "branch_partner"
                                ? "bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-650 dark:text-emerald-400 border border-emerald-500/20 dark:border-emerald-500/30"
                                : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-white/5"
                            }`}>
                              {getBranchTypeText(loc.branchType)}
                            </span>
                          </div>

                          {/* Address Info */}
                          <p className="text-[11px] text-slate-600 dark:text-slate-350 leading-relaxed font-semibold">
                            {loc.address}, {loc.city}, {loc.state} - {loc.pincode}
                          </p>

                          {/* Phone & Working Hours */}
                          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[10px] text-slate-500 dark:text-slate-450 font-bold pt-2 border-t border-slate-200/50 dark:border-white/5">
                            <span className="flex items-center gap-1">
                              <Phone className="w-3 h-3 text-slate-400 dark:text-slate-500" />
                              {loc.phoneNumber}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-slate-400 dark:text-slate-500" />
                              {loc.workingHours}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

            </div>

            {/* Right Panel: Sticky Map & Live Details */}
            <div className={`lg:col-span-7 flex flex-col space-y-5 h-full lg:sticky lg:top-5 w-full ${activeMobileTab === "map" ? "flex" : "hidden lg:flex"}`}>
              {activeBranch ? (
                <div className="bg-white/85 dark:bg-slate-900/30 border border-slate-200 dark:border-white/10 rounded-3xl overflow-hidden p-5 flex flex-col h-full space-y-4 backdrop-blur-md shadow-sm">
                  
                  {/* Google Maps iframe Embed */}
                  <div className="relative w-full aspect-video lg:h-[420px] rounded-2xl overflow-hidden border border-slate-200 dark:border-white/5 bg-slate-100 dark:bg-slate-950">
                    <iframe
                      src={getMapEmbedUrl(activeBranch)}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={true}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Google Map showing ${activeBranch.name}`}
                      className="absolute inset-0 w-full h-full grayscale-[15%] contrast-[1.05]"
                    />
                  </div>

                  {/* Dynamic Active Branch Info Panel */}
                  <div className="space-y-4 pt-2">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-450 block">
                          Selected Location Details
                        </span>
                        <h2 className="text-xl font-black text-slate-800 dark:text-white mt-1">
                          {activeBranch.name}
                        </h2>
                      </div>
                      <a
                        href={getGoogleMapUrl(activeBranch)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-full border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-white text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                      >
                        <Compass className="w-4 h-4 text-brand-blue dark:text-sky-400" />
                        <span>Navigate</span>
                      </a>
                    </div>

                    {/* Support Scope badge description */}
                    <div className="p-4 bg-emerald-500/[0.02] dark:bg-emerald-500/[0.03] border-l-2 border-emerald-500/40 dark:border-emerald-400/40 rounded-r-2xl border border-slate-200 dark:border-white/5 text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-semibold">
                      <span className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-white mb-1.5 uppercase tracking-wider text-[9px]">
                        <ShieldCheck className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
                        <span>Authorized Support Scope</span>
                      </span>
                      {activeBranch.supportScope}
                    </div>

                    {/* Meta contacts list */}
                    <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200/50 dark:border-white/5">
                      <div className="flex items-start gap-3">
                        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-250 dark:border-white/10 text-slate-500 dark:text-slate-350 shrink-0">
                          <Clock className="w-4.5 h-4.5" />
                        </div>
                        <div>
                          <span className="text-[9px] text-slate-400 dark:text-slate-500 font-bold block uppercase tracking-wider">Timing & Slots</span>
                          <span className="text-xs font-bold text-slate-800 dark:text-white block mt-0.5">{activeBranch.workingHours}</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-250 dark:border-white/10 text-slate-500 dark:text-slate-350 shrink-0">
                          <Phone className="w-4.5 h-4.5" />
                        </div>
                        <div>
                          <span className="text-[9px] text-slate-400 dark:text-slate-500 font-bold block uppercase tracking-wider">Contact Number</span>
                          <span className="text-xs font-bold text-slate-800 dark:text-white block mt-0.5">{activeBranch.phoneNumber}</span>
                        </div>
                      </div>
                    </div>

                    {/* Full WhatsApp and Phone Action Triggers */}
                    <div className="flex items-center gap-3 pt-4 border-t border-slate-200/50 dark:border-white/5">
                      <a
                        href={getWhatsAppLink(activeBranch)}
                        onClick={handleWhatsAppClick}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/10 transition-all hover:scale-102 cursor-pointer"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Inquire on WhatsApp</span>
                      </a>
                      <a
                        href={`tel:${activeBranch.phoneNumber}`}
                        className="py-3 px-6 rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-all hover:scale-102 cursor-pointer"
                      >
                        <Phone className="w-4 h-4" />
                        <span>Call Shop</span>
                      </a>
                    </div>

                  </div>

                </div>
              ) : (
                <div className="flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-900/10 border border-slate-200 dark:border-white/5 rounded-3xl p-10 text-center h-[400px]">
                  <Globe className="w-12 h-12 text-slate-400 dark:text-slate-650 animate-pulse mb-3" />
                  <p className="text-slate-500 dark:text-slate-400 text-xs font-bold">Select a branch center on the left to show the live map.</p>
                </div>
              )}
            </div>

          </div>
        )}
      </section>
    </div>
  );
}
