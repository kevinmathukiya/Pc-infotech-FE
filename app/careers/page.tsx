"use client";

import React, { useEffect, useState, useMemo } from "react";
import { careerService, ICareer } from "../../lib/api/careerService";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, Briefcase, Award, ArrowRight, Zap, RefreshCw } from "lucide-react";
import Link from "next/link";

export default function CareersPage() {
  const [careers, setCareers] = useState<ICareer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Filter states
  const [search, setSearch] = useState("");
  const [selectedDept, setSelectedDept] = useState("All");
  const [selectedType, setSelectedType] = useState("All");

  const fetchCareers = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await careerService.getAllCareers();
      if (res.success) {
        setCareers(res.data.careers || []);
      } else {
        setError(res.message || "Failed to load active career openings.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "An unexpected error occurred while loading careers.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCareers();
  }, []);

  // Compute unique departments for filter list
  const departments = useMemo(() => {
    const depts = new Set<string>();
    careers.forEach((c) => {
      if (c.department) depts.add(c.department);
    });
    return ["All", ...Array.from(depts)];
  }, [careers]);

  // Compute unique job types for filter list
  const jobTypes = ["All", "Full-time", "Part-time", "Contract", "Internship"];

  // Filtered listings
  const filteredCareers = useMemo(() => {
    return careers.filter((c) => {
      const matchesSearch =
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.description.toLowerCase().includes(search.toLowerCase()) ||
        c.location.toLowerCase().includes(search.toLowerCase());
      
      const matchesDept = selectedDept === "All" || c.department === selectedDept;
      const matchesType = selectedType === "All" || c.type === selectedType;

      return matchesSearch && matchesDept && matchesType;
    });
  }, [careers, search, selectedDept, selectedType]);

  return (
    <div className="min-h-screen pt-28 pb-16 bg-slate-50 dark:bg-[#070b13] text-slate-800 dark:text-slate-100 transition-colors duration-300">
      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto space-y-12">
        
        {/* Banner Section */}
        <div className="relative rounded-3xl p-8 sm:p-12 overflow-hidden border border-slate-200/50 dark:border-slate-850 bg-white/70 dark:bg-[#0b111e]/70 backdrop-blur-2xl shadow-xl flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/5 to-brand-red/5 -z-10" />
          <div className="space-y-4 max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-brand-red/10 text-brand-red border border-brand-red/20 uppercase tracking-widest">
              <Zap size={12} className="fill-current" /> We are Hiring!
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-[#202938] via-[#374151] to-brand-blue dark:from-white dark:via-slate-200 dark:to-brand-red bg-clip-text text-transparent leading-tight">
              Build Your Career with PC Infotech
            </h1>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium max-w-xl">
              Join Gujarat's leading team of certified hardware specialists, network systems engineers, and customer support professionals. Help us troubleshoot and repair critical technology.
            </p>
          </div>
          
          <div className="relative shrink-0 w-32 h-32 flex items-center justify-center rounded-2xl border border-slate-200/40 dark:border-slate-800 bg-white dark:bg-[#0f172a] shadow-inner p-4 scale-95 md:scale-100">
            <img src="/image/pc_logo.png" alt="PC Infotech Logo" className="max-h-full max-w-full object-contain" />
          </div>
        </div>

        {/* Searching and Filter Actions */}
        <div className="glass-panel border border-slate-200/50 dark:border-slate-800 p-6 rounded-2xl shadow-lg bg-white/80 dark:bg-[#090f19]/80 backdrop-blur-xl space-y-6">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search by job title, location, keywords..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 dark:bg-[#0a0f1b] border border-slate-200 dark:border-slate-800 rounded-2xl pl-12 pr-6 py-4 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue dark:focus:ring-brand-red transition-all"
            />
            <Search className="absolute left-4.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-slate-100 dark:border-slate-800 pt-4">
            {/* Department selection */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400">Filter Department</span>
              <div className="flex flex-wrap gap-2">
                {departments.map((dept) => (
                  <button
                    key={dept}
                    onClick={() => setSelectedDept(dept)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedDept === dept
                        ? "bg-gradient-to-r from-brand-blue to-brand-red text-white shadow-md shadow-brand-red/10"
                        : "bg-slate-100 dark:bg-[#121b2d] border border-slate-200/40 dark:border-slate-800/40 text-slate-500 dark:text-slate-450 hover:text-slate-800 dark:hover:text-white"
                    }`}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>

            {/* Type selection */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400">Filter Job Type</span>
              <div className="flex flex-wrap gap-2">
                {jobTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedType === type
                        ? "bg-gradient-to-r from-brand-blue to-brand-red text-white shadow-md shadow-brand-red/10"
                        : "bg-slate-100 dark:bg-[#121b2d] border border-slate-200/40 dark:border-slate-800/40 text-slate-500 dark:text-slate-450 hover:text-slate-800 dark:hover:text-white"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Listings Display Grid */}
        {loading ? (
          <div className="flex h-[40vh] flex-col items-center justify-center gap-3">
            <RefreshCw className="animate-spin text-brand-red" size={32} />
            <p className="text-xs uppercase tracking-widest text-slate-400 font-bold animate-pulse">Loading listings...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12 border border-red-500/20 bg-red-500/5 rounded-2xl">
            <p className="text-sm font-semibold text-red-500">{error}</p>
            <button onClick={fetchCareers} className="mt-4 px-4 py-2 bg-red-500 text-white rounded-xl text-xs font-bold hover:bg-red-600 transition-colors">
              Retry Load
            </button>
          </div>
        ) : filteredCareers.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {filteredCareers.map((c) => (
                <motion.div
                  key={c._id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="group relative rounded-2xl border border-slate-200/50 dark:border-slate-850 bg-white dark:bg-[#0a0f1d] hover:border-brand-red/35 dark:hover:border-brand-red/35 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-md"
                >
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-brand-blue to-brand-red opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {/* Career Card Image */}
                  <div className="relative w-full h-44 overflow-hidden bg-slate-900 border-b border-slate-100 dark:border-slate-850 shrink-0">
                    {c.image?.url ? (
                      <img
                        src={c.image.url}
                        alt={c.title}
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center relative">
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:20px_20px]" />
                        <Briefcase size={36} className="text-slate-600 dark:text-slate-500" />
                      </div>
                    )}
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest bg-slate-950/80 text-white backdrop-blur-md border border-white/10">
                      {c.type}
                    </div>
                  </div>

                  <div className="p-6 space-y-4 flex-1">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest font-extrabold text-brand-blue dark:text-brand-red">{c.department}</span>
                      <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 group-hover:text-brand-blue dark:group-hover:text-brand-red transition-colors duration-200 line-clamp-2 mt-1">
                        {c.title}
                      </h3>
                    </div>

                    <div className="space-y-2 pt-2 text-xs text-slate-500 dark:text-slate-400 font-semibold border-t border-slate-100 dark:border-slate-900">
                      <div className="flex items-center gap-2">
                        <MapPin size={13} className="text-slate-400 shrink-0" />
                        <span>{c.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Briefcase size={13} className="text-slate-400 shrink-0" />
                        <span>{c.type}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award size={13} className="text-slate-400 shrink-0" />
                        <span>Exp: {c.experienceLevel}</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 shrink-0">
                    <Link
                      href={`/careers/${c._id}`}
                      className="w-full h-11 bg-slate-100 dark:bg-[#121a2c] hover:bg-gradient-to-r hover:from-brand-blue hover:to-brand-red text-slate-700 dark:text-slate-200 hover:text-white rounded-xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-1.5 group/btn border border-slate-200/40 dark:border-slate-800/40 hover:border-transparent cursor-pointer"
                    >
                      View Details & Apply
                      <ArrowRight size={13} className="group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-20 border border-slate-200/50 dark:border-slate-800 bg-white dark:bg-[#080d19] rounded-2xl shadow">
            <Briefcase size={40} className="mx-auto text-slate-350 dark:text-slate-750 mb-3" />
            <p className="text-sm text-slate-500 font-medium">No open job postings match your active filter tags.</p>
          </div>
        )}
      </div>
    </div>
  );
}
