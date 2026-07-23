"use client";

import React, { useEffect, useState, useMemo } from "react";
import { careerService, ICareer } from "../../lib/api/careerService";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  MapPin, 
  Briefcase, 
  Award, 
  ArrowRight, 
  Eye, 
  X, 
  Building2,
  TrendingUp,
  GraduationCap,
  Users,
  CheckCircle2,
  Zap,
  Filter
} from "lucide-react";
import Link from "next/link";

const PERKS = [
  {
    icon: TrendingUp,
    title: "Career Growth",
    desc: "Clear promotion paths & merit appraisals",
    color: "text-blue-500 bg-blue-500/10 border-blue-500/20",
  },
  {
    icon: GraduationCap,
    title: "Paid Certifications",
    desc: "100% sponsored HP & Canon training",
    color: "text-red-500 bg-red-500/10 border-red-500/20",
  },
  {
    icon: Building2,
    title: "Advanced Repair Labs",
    desc: "SMD & BGA component-level stations",
    color: "text-amber-500 bg-amber-500/10 border-amber-500/20",
  },
  {
    icon: Users,
    title: "Expert Mentorship",
    desc: "20+ years senior engineering support",
    color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
  },
];

export default function CareersPage() {
  const [careers, setCareers] = useState<ICareer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Filter states
  const [search, setSearch] = useState("");
  const [selectedDept, setSelectedDept] = useState("All");
  const [selectedType, setSelectedType] = useState("All");

  // Quick View Modal state
  const [quickViewCareer, setQuickViewCareer] = useState<ICareer | null>(null);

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
    } catch (err: unknown) {
      console.error(err);
      const errorObj = err as { message?: string };
      setError(errorObj?.message || "An unexpected error occurred while loading careers.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    careerService.getAllCareers().then((res) => {
      if (!isMounted) return;
      if (res.success) {
        setCareers(res.data.careers || []);
      } else {
        setError(res.message || "Failed to load active career openings.");
      }
      setLoading(false);
    }).catch((err: unknown) => {
      if (!isMounted) return;
      console.error(err);
      const errorObj = err as { message?: string };
      setError(errorObj?.message || "An unexpected error occurred while loading careers.");
      setLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  // Compute unique departments for filter list
  const departments = useMemo(() => {
    const depts = new Set<string>();
    careers.forEach((c) => {
      if (c.department) depts.add(c.department);
    });
    return ["All", ...Array.from(depts)];
  }, [careers]);

  // Job types filter options
  const jobTypes = ["All", "Full-time", "Part-time", "Contract", "Internship"];

  // Filtered listings
  const filteredCareers = useMemo(() => {
    return careers.filter((c) => {
      const matchesSearch =
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.description.toLowerCase().includes(search.toLowerCase()) ||
        c.location.toLowerCase().includes(search.toLowerCase()) ||
        c.department.toLowerCase().includes(search.toLowerCase());

      const matchesDept = selectedDept === "All" || c.department === selectedDept;
      const matchesType = selectedType === "All" || c.type === selectedType;

      return matchesSearch && matchesDept && matchesType;
    });
  }, [careers, search, selectedDept, selectedType]);

  return (
    <div className="min-h-screen pt-28 pb-24 bg-slate-50 dark:bg-[#070b13] text-slate-800 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden">
      
      {/* Soft Ambient Background Glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-r from-brand-blue/10 via-sky-500/5 to-brand-red/10 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-6xl mx-auto space-y-14 relative z-10">
        
        {/* ═══════════════════════════════════════════════ ELEGANT HERO SECTION */}
        <section className="text-center space-y-6 pt-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-extrabold tracking-wide uppercase bg-gradient-to-r from-brand-blue/10 to-brand-red/10 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 shadow-sm"
          >
            <Zap className="w-3.5 h-3.5 text-brand-red fill-current" />
            <span>Join Surat&apos;s Trusted IT Engineering Team</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-black tracking-tight leading-tight text-slate-900 dark:text-white"
          >
            Shape the Future of <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-brand-blue via-sky-500 to-brand-red bg-clip-text text-transparent">
              Hardware Engineering
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-xs sm:text-base text-slate-600 dark:text-slate-300 font-semibold max-w-2xl mx-auto leading-relaxed"
          >
            Explore career opportunities at PC Infotech. Work with certified HP &amp; Canon printer specialists, laptop engineers, and advanced SMD repair labs in Surat.
          </motion.p>

          {/* Quick Perks Strip */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-4xl mx-auto"
          >
            {PERKS.map((perk, idx) => {
              const Icon = perk.icon;
              return (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-white/80 dark:bg-[#0c1220]/90 border border-slate-200/70 dark:border-slate-800 backdrop-blur-xl text-left space-y-1 shadow-sm hover:border-brand-blue/30 transition-all"
                >
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg border ${perk.color}`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-bold text-slate-800 dark:text-white truncate">
                      {perk.title}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium truncate">
                    {perk.desc}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </section>

        {/* ═══════════════════════════════════════════════ SEARCH & FILTER BAR */}
        <section className="p-6 rounded-3xl bg-white/90 dark:bg-[#0b101e]/90 border border-slate-200/80 dark:border-slate-800 shadow-xl backdrop-blur-2xl space-y-5">
          {/* Search Box */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search positions by job title, location, or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-100/80 dark:bg-[#070b14] border border-slate-200 dark:border-slate-800 rounded-2xl pl-12 pr-12 py-3.5 text-xs sm:text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-brand-blue dark:focus:border-brand-red transition-all placeholder-slate-400 shadow-inner"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-extrabold text-slate-400 hover:text-slate-800 dark:hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Mobile Filter Dropdowns (Mobile only) */}
          <div className="grid grid-cols-2 gap-3 sm:hidden pt-2 border-t border-slate-100 dark:border-slate-800/80">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-black text-slate-400 flex items-center gap-1">
                <Filter className="w-3 h-3 text-brand-blue" /> Dept
              </label>
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="w-full bg-slate-100 dark:bg-[#121928] border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 dark:text-slate-100 outline-none focus:border-brand-blue"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                    {dept === "All" ? "All Departments" : dept}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-black text-slate-400 flex items-center gap-1">
                <Briefcase className="w-3 h-3 text-brand-red" /> Type
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full bg-slate-100 dark:bg-[#121928] border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 dark:text-slate-100 outline-none focus:border-brand-blue"
              >
                {jobTypes.map((type) => (
                  <option key={type} value={type} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                    {type === "All" ? "All Types" : type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Department & Contract Filter Tabs (Desktop only) */}
          <div className="hidden sm:flex flex-wrap items-center justify-between gap-4 pt-1 border-t border-slate-100 dark:border-slate-800/80">
            {/* Department Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] uppercase font-black text-slate-400 mr-1 flex items-center gap-1">
                <Filter className="w-3 h-3" /> Dept:
              </span>
              {departments.map((dept) => {
                const isActive = selectedDept === dept;
                return (
                  <button
                    key={dept}
                    onClick={() => setSelectedDept(dept)}
                    className={`relative px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer select-none ${
                      isActive
                        ? "text-white"
                        : "bg-slate-100 dark:bg-[#121928] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200/60 dark:border-slate-800"
                    }`}
                  >
                    <span className="relative z-10">{dept}</span>
                    {isActive && (
                      <motion.span
                        layoutId="activeDeptPill"
                        className="absolute inset-0 bg-brand-blue dark:bg-brand-red rounded-xl z-0 shadow-md shadow-brand-blue/20"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Contract Type Pills */}
            <div className="flex items-center gap-1.5">
              {jobTypes.map((type) => {
                const isActive = selectedType === type;
                return (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-sm"
                        : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════ JOB CARDS GRID */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1322] p-6 space-y-4 animate-pulse">
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3" />
                <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
                <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-xl w-full mt-4" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12 p-6 border border-red-500/20 bg-red-500/5 rounded-3xl space-y-3 max-w-md mx-auto">
            <p className="text-xs font-bold text-red-500">{error}</p>
            <button 
              onClick={fetchCareers} 
              className="px-5 py-2 bg-brand-red text-white rounded-xl text-xs font-bold cursor-pointer"
            >
              Retry Loading Careers
            </button>
          </div>
        ) : filteredCareers.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCareers.map((c) => (
              <motion.div
                key={c._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className="group relative rounded-[28px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#0a0f1d] hover:border-brand-blue/50 dark:hover:border-brand-red/50 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Glowing Top Line Accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-blue to-brand-red opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

                {/* Career Card Header / Image Area */}
                <div className="relative w-full h-44 overflow-hidden bg-slate-900 border-b border-slate-100 dark:border-slate-800/80 shrink-0">
                  {c.image?.url ? (
                    <img
                      src={c.image.url}
                      alt={c.title}
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-108"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 flex items-center justify-center relative">
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:16px_16px]" />
                      <Briefcase className="w-10 h-10 text-slate-700 dark:text-slate-600" />
                    </div>
                  )}

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />

                  {/* Department Badge Pill */}
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-brand-blue/90 text-white backdrop-blur-md border border-white/10 shadow-md">
                    {c.department}
                  </span>

                  {/* Contract Type Badge */}
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-slate-950/80 text-white backdrop-blur-md border border-white/10 shadow-md">
                    {c.type}
                  </span>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-base font-black text-slate-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-red transition-colors duration-200 line-clamp-2 leading-snug">
                      {c.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold line-clamp-2 leading-relaxed">
                      {c.description.replace(/<[^>]*>?/gm, "")}
                    </p>
                  </div>

                  {/* Metadata Chips */}
                  <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs font-bold text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-brand-red shrink-0" />
                      <span className="truncate">{c.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span>Exp: {c.experienceLevel}</span>
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="px-6 pb-6 pt-1 shrink-0 grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => setQuickViewCareer(c)}
                    className="w-full h-10 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 border border-slate-200/60 dark:border-slate-800 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Quick View</span>
                  </button>

                  <Link
                    href={`/careers/${c._id}`}
                    className="w-full h-10 rounded-xl bg-brand-blue hover:bg-brand-blue-dark dark:bg-brand-red dark:hover:bg-brand-red-dark text-white text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-md shadow-brand-red/15 cursor-pointer group/btn"
                  >
                    <span>Apply</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div className="text-center py-16 border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#0a0f1d] rounded-3xl p-8 space-y-4 shadow-sm">
            <div className="p-4 bg-slate-100 dark:bg-slate-900 rounded-full w-fit mx-auto">
              <Briefcase className="w-8 h-8 text-slate-400" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-black text-slate-900 dark:text-white">No Positions Found</h3>
              <p className="text-xs text-slate-500 font-semibold max-w-sm mx-auto">
                No active job postings match your search filter or department selection.
              </p>
            </div>
            <button
              onClick={() => {
                setSearch("");
                setSelectedDept("All");
                setSelectedType("All");
              }}
              className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-black text-xs uppercase tracking-wider hover:scale-102 transition-all cursor-pointer shadow-md"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* ═══════════════════════════════════════════════ QUICK VIEW MODAL */}
      <AnimatePresence>
        {quickViewCareer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="relative w-full max-w-xl max-h-[82vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#0a101f] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl text-slate-800 dark:text-slate-100"
            >
              {/* Close Button */}
              <button
                onClick={() => setQuickViewCareer(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-2.5 pr-6">
                <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 dark:text-brand-red rounded-full">
                  {quickViewCareer.department} Department
                </span>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                  {quickViewCareer.title}
                </h3>
                <div className="flex flex-wrap gap-3 text-xs font-bold text-slate-500 dark:text-slate-400">
                  <span>{quickViewCareer.location}</span>
                  <span>•</span>
                  <span>{quickViewCareer.type}</span>
                  <span>•</span>
                  <span>Exp: {quickViewCareer.experienceLevel}</span>
                </div>
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 space-y-2">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">Role Overview</h4>
                <div
                  className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-semibold leading-relaxed prose dark:prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: quickViewCareer.description }}
                />
              </div>

              {quickViewCareer.requirements?.length > 0 && (
                <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 space-y-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">Key Qualifications</h4>
                  <div className="grid gap-2">
                    {quickViewCareer.requirements.map((req, rIdx) => (
                      <div key={rIdx} className="flex items-start gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 flex items-center justify-end gap-3">
                <button
                  onClick={() => setQuickViewCareer(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Close
                </button>
                <Link
                  href={`/careers/${quickViewCareer._id}`}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-blue to-brand-red text-white text-xs font-black uppercase tracking-wider shadow-md hover:scale-102 transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
