"use client";

import React, { useState, useEffect } from "react";
import { serviceService, IService } from "../lib/api";
import { motion } from "framer-motion";
import { Printer, Laptop, Wrench, RefreshCw, Layers, Radio, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

const ICONS = {
  printer: Printer,
  laptop: Laptop,
  wrench: Wrench,
  refresh: RefreshCw,
  layers: Layers,
  radio: Radio,
};

const BRAND_THEMES = [
  { 
    glow: "rgba(27, 73, 101, 0.18)", 
    color: "#1b4965", 
    border: "group-hover:border-brand-blue/50",
    gradient: "from-brand-blue/20 to-brand-blue/5"
  },
  { 
    glow: "rgba(242, 92, 84, 0.22)", 
    color: "#f25c54", 
    border: "group-hover:border-brand-red/50",
    gradient: "from-brand-red/20 to-brand-red/5"
  },
  { 
    glow: "rgba(16, 185, 129, 0.18)", 
    color: "#10b981", 
    border: "group-hover:border-emerald-500/50",
    gradient: "from-emerald-500/20 to-emerald-500/5"
  },
  { 
    glow: "rgba(245, 158, 11, 0.18)", 
    color: "#f59e0b", 
    border: "group-hover:border-amber-500/50",
    gradient: "from-amber-500/20 to-amber-500/5"
  },
];

// Framer Motion entry variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 70,
      damping: 15,
    }
  },
  hover: (theme: { glow: string }) => ({
    y: -8,
    scale: 1.015,
    boxShadow: `0 20px 30px -10px ${theme.glow}`,
  })
};

export default function ServicesGrid() {
  const [services, setServices] = useState<IService[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const response = await serviceService.getAllServices();
      if (response.success) {
        setServices(response.data.services || []);
        setError(null);
      } else {
        setError(response.message || "Failed to load services.");
      }
    } catch (err) {
      const errMsg = err && typeof err === "object" && "message" in err
        ? String((err as { message: string }).message)
        : "Failed to load services.";
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const getServiceIcon = (name: string, category: string) => {
    const term = (name + " " + category).toLowerCase();
    if (term.includes("printer") || term.includes("toner") || term.includes("ink")) return ICONS.printer;
    if (term.includes("laptop") || term.includes("pc") || term.includes("computer") || term.includes("screen")) return ICONS.laptop;
    if (term.includes("refill") || term.includes("refilling")) return ICONS.refresh;
    if (term.includes("spare") || term.includes("parts")) return ICONS.wrench;
    if (term.includes("upgrade") || term.includes("ssd") || term.includes("ram")) return ICONS.layers;
    if (term.includes("network") || term.includes("cctv") || term.includes("wifi") || term.includes("amc")) return ICONS.radio;
    return ICONS.wrench;
  };

  const getServiceHighlights = (serviceName: string) => {
    const name = serviceName.toLowerCase();
    if (name.includes("printer") || name.includes("toner") || name.includes("ink")) {
      return ["Laser Alignment Diagnostic", "Timing Roller Calibrations"];
    }
    if (name.includes("laptop") || name.includes("pc") || name.includes("computer")) {
      return ["Chip-Level Micro-soldering", "Full Thermal Paste Refresh"];
    }
    if (name.includes("cctv") || name.includes("network")) {
      return ["Wireless Signal Strength Tuning", "Annual AMC Maintenance Cover"];
    }
    return ["Certified OEM Spares Backing", "Surat Store Onsite Engineers"];
  };

  return (
    <section id="services" className="py-20 bg-slate-50 dark:bg-[#070b11] relative overflow-hidden">
      {/* Dynamic decorative background lights */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-blue/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-red/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="glass-panel p-6 rounded-[28px] border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 flex flex-col justify-between space-y-4"
              >
                <div>
                  {/* Image Skeleton */}
                  <div className="w-full h-48 rounded-2xl shimmer mb-5" />
                  
                  {/* Mimic row */}
                  <div className="flex justify-between items-center mb-4">
                    <div className="w-1/3 h-4 rounded-full shimmer" />
                    <div className="w-1/4 h-4 rounded-full shimmer" />
                  </div>

                  {/* Title Skeleton */}
                  <div className="h-6 rounded-lg shimmer w-3/4 mb-3" />

                  {/* Desc Skeleton */}
                  <div className="space-y-2 mb-5">
                    <div className="h-3 rounded shimmer w-full" />
                    <div className="h-3 rounded shimmer w-5/6" />
                  </div>

                  {/* Highlights Skeleton */}
                  <div className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-slate-800/40">
                    <div className="flex items-center gap-2">
                      <div className="w-3.5 h-3.5 rounded-full shimmer shrink-0" />
                      <div className="h-3 rounded shimmer w-1/2" />
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3.5 h-3.5 rounded-full shimmer shrink-0" />
                      <div className="h-3 rounded shimmer w-2/3" />
                    </div>
                  </div>
                </div>

                {/* Actions Skeleton */}
                <div className="pt-4 border-t border-slate-200/40 dark:border-slate-800/40 w-full mt-auto">
                  <div className="h-10 rounded-xl shimmer w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          /* Custom Connection Error Card */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-10 rounded-[28px] border border-red-200/50 dark:border-red-900/30 bg-red-50/5 dark:bg-red-950/5 text-center max-w-md mx-auto shadow-xl backdrop-blur-md"
          >
            <div className="w-16 h-16 bg-red-100 dark:bg-red-950/50 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500">
              <Radio className="w-8 h-8 animate-pulse" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-red-400">Connection Interrupted</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-semibold leading-relaxed">
              We couldn't retrieve the servicing portfolios. Please check your internet connection or try again.
            </p>
            <button
              onClick={fetchServices}
              className="mt-6 px-5 py-2.5 bg-red-500 hover:bg-red-600 active:scale-98 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-md shadow-red-500/10"
            >
              Retry Connection
            </button>
          </motion.div>
        ) : (
          /* Services Staggered Grid */
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service, index) => {
              const Icon = getServiceIcon(service.name, service.serviceCategory);
              const theme = BRAND_THEMES[index % BRAND_THEMES.length];
              
              // Load actual features/benefits if present, otherwise fallback to defaults
              const highlights = (service.features && service.features.length > 0)
                ? service.features.slice(0, 2)
                : (service.benefits && service.benefits.length > 0)
                ? service.benefits.slice(0, 2)
                : getServiceHighlights(service.name);

              return (
                <motion.div
                  key={service._id}
                  variants={cardVariants}
                  whileHover="hover"
                  custom={theme}
                  className={`glass-panel group p-6 rounded-[28px] border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 flex flex-col justify-between cursor-pointer transition-all duration-300 ${theme.border}`}
                >
                  <div>
                    {/* Header Image Panel */}
                    <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-5 border border-slate-200/40 dark:border-slate-800/60 bg-slate-100 dark:bg-slate-950/40">
                      {service.image?.url ? (
                        <motion.img
                          variants={{
                            hover: { scale: 1.08 }
                          }}
                          transition={{ duration: 0.4 }}
                          src={service.image.url}
                          alt={service.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className={`w-full h-full bg-gradient-to-br ${theme.gradient} flex items-center justify-center`}>
                          <Icon className="w-12 h-12 opacity-30 text-slate-400 dark:text-slate-600" />
                        </div>
                      )}
                      
                      {/* Floating Category Badge */}
                      <span className="absolute top-3 right-3 text-[9px] font-black px-2.5 py-1 bg-slate-950/85 text-white rounded-full border border-white/10 uppercase tracking-widest">
                        {service.serviceCategory}
                      </span>
                      
                      {/* Floating Brand Icon Overlay */}
                      <motion.div
                        variants={{
                          hover: { scale: 1.15, rotate: 8 }
                        }}
                        transition={{ type: "spring" as const, stiffness: 300, damping: 12 }}
                        className="absolute bottom-3 left-3 p-2.5 rounded-xl text-white shadow-md flex items-center justify-center"
                        style={{ backgroundColor: theme.color }}
                      >
                        <Icon className="w-4 h-4" />
                      </motion.div>
                    </div>

                    {/* Title */}
                    <h3
                      className="text-lg font-black text-slate-900 dark:text-white mb-2 transition-colors duration-300 group-hover:text-slate-950 dark:group-hover:text-white"
                      style={{ color: "" }}
                    >
                      {service.name}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-4 font-semibold line-clamp-2 min-h-[2.5rem]">
                      {service.shortDescription}
                    </p>

                    {/* Highlights bullet checklist */}
                    <ul className="space-y-2 mb-5 pt-3.5 border-t border-slate-100 dark:border-slate-800/40">
                      {highlights.map((highlight, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2 text-[11px] font-bold text-slate-600 dark:text-slate-400">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions buttons */}
                  <div className="pt-4 border-t border-slate-200/40 dark:border-slate-800/40 w-full mt-auto">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full"
                    >
                      <Link
                        href={`/services/${service.slug}`}
                        className="w-full py-2.5 bg-slate-50 dark:bg-slate-950/60 border border-slate-200/60 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-black rounded-xl text-center flex items-center justify-center gap-1 cursor-pointer transition-all duration-300 hover:bg-slate-100 dark:hover:bg-slate-900"
                      >
                        <span>View Details</span>
                        <motion.span
                          variants={{
                            hover: { x: 4 }
                          }}
                          transition={{ type: "spring" as const, stiffness: 300, damping: 15 }}
                          className="inline-block"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </motion.span>
                      </Link>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}
