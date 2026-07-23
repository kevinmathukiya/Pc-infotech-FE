"use client";

import React, { useState, useEffect, useRef } from "react";
import { serviceService, IService } from "../../lib/api";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getWhatsAppLink as getGlobalWhatsAppLink } from "@/lib/constants/contact";
import {
  Sparkles,
  ShieldCheck,
  HelpCircle,
  Clock,
  Wrench,
  FileText,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShoppingBag
} from "lucide-react";

const BRAND_THEMES = [
  {
    glow: "rgba(27, 73, 101, 0.4)",
    color: "#1b4965",
    border: "border-[#1b4965]/60",
    text: "text-sky-400",
    bg: "bg-sky-500",
    shadow: "shadow-sky-500/20"
  },
  {
    glow: "rgba(242, 92, 84, 0.45)",
    color: "#f25c54",
    border: "border-[#f25c54]/60",
    text: "text-red-400",
    bg: "bg-red-500",
    shadow: "shadow-red-500/20"
  },
  {
    glow: "rgba(16, 185, 129, 0.4)",
    color: "#10b981",
    border: "border-emerald-500/60",
    text: "text-emerald-400",
    bg: "bg-emerald-500",
    shadow: "shadow-emerald-500/20"
  },
  {
    glow: "rgba(245, 158, 11, 0.4)",
    color: "#f59e0b",
    border: "border-amber-500/60",
    text: "text-amber-400",
    bg: "bg-amber-500",
    shadow: "shadow-amber-500/20"
  },
];

export default function ServicesPage() {
  const router = useRouter();
  const [services, setServices] = useState<IService[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const bottomScrollContainerRef = useRef<HTMLDivElement>(null);

  // Resize listener for responsive 3D spacing
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const response = await serviceService.getAllServices({ limit: 100 });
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

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>, service: IService) => {
    const isLoggedIn = !!localStorage.getItem("userName");
    if (!isLoggedIn) {
      e.preventDefault();
      sessionStorage.setItem("redirectAfterLogin", window.location.pathname);
      router.push("/auth");
    }
  };

  const getWhatsAppLink = (service: IService) => {
    const text = `Hello PC Infotech! 👋
I would like to enquire about this service booking:
━━━━━━━━━━━━━━━━━━━━
🔧 Service: ${service.name} 
📂 Category: ${service.serviceCategory}
━━━━━━━━━━━━━━━━━━━━
Please let me know available slots and pricing details. Thanks!`;
    return getGlobalWhatsAppLink(text);
  };

  const scrollBottomSlider = (direction: "left" | "right") => {
    if (bottomScrollContainerRef.current) {
      const container = bottomScrollContainerRef.current;
      const scrollAmount = direction === "left" ? -324 : 324;
      container.scrollBy({
        left: scrollAmount,
        behavior: "smooth"
      });
    }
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

  const mainServices = services.slice(0, 5);
  const bottomServices = services.slice(5);

  const activeService = mainServices[activeIndex];
  const theme = BRAND_THEMES[activeIndex % BRAND_THEMES.length];

  const activeHighlights = activeService
    ? (activeService.features && activeService.features.length > 0)
      ? activeService.features.slice(0, 2)
      : (activeService.benefits && activeService.benefits.length > 0)
        ? activeService.benefits.slice(0, 2)
        : getServiceHighlights(activeService.name)
    : [];

  const backgroundImageUrl = activeService?.image?.url || "/image/services_banner_bg.png";

  return (
    <div className="flex flex-col text-white min-h-screen">
      {/* Immersive 3D Slider Section */}
      <section className="relative min-h-[50vh] lg:min-h-screen flex items-center overflow-hidden py-12 lg:py-14">

        {/* Dynamic Background Image Canvas with crossfade */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#070b11]">
          <AnimatePresence mode="sync">
            <motion.div
              key={backgroundImageUrl}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 w-full h-full bg-cover bg-center filter blur-[6px] scale-105"
              style={{ backgroundImage: `url('${backgroundImageUrl}')` }}
            />
          </AnimatePresence>
          {/* Subtle grid pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
          {/* Dark scrim overlay and smooth bottom fade out */}
          <div className="absolute inset-0 bg-slate-950/60 dark:bg-slate-950/70 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-100 dark:from-[#070b11] via-slate-100/50 dark:via-[#070b11]/50 to-transparent pointer-events-none transition-colors duration-300" />
        </div>

        {/* Neon Glow Ambient Lighting reflecting active category - remains full section range */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full filter blur-[120px] opacity-25 transition-all duration-700 pointer-events-none z-0"
          style={{ backgroundColor: theme?.color }}
        />

        {/* Foreground Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          {loading ? (
            /* Loading State Skeleton */
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 space-y-6 animate-pulse">
                <div className="h-6 bg-white/10 rounded-full w-1/3" />
                <div className="h-12 bg-white/10 rounded-xl w-3/4" />
                <div className="h-4 bg-white/10 rounded w-full" />
                <div className="space-y-3 pt-6">
                  <div className="h-10 bg-white/10 rounded-xl w-1/2" />
                </div>
              </div>
              <div className="lg:col-span-7 flex justify-center py-20">
                <div className="w-[300px] h-[400px] bg-white/5 rounded-3xl animate-pulse" />
              </div>
            </div>
          ) : error ? (
            /* Error Card */
            <div className="glass-panel p-10 rounded-[28px] border border-red-500/20 bg-red-950/10 text-center max-w-md mx-auto shadow-2xl backdrop-blur-md">
              <h3 className="text-lg font-bold text-red-400">Failed to Load Portfolios</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">{error}</p>
              <button
                onClick={fetchServices}
                className="mt-6 px-6 py-2.5 bg-brand-red hover:bg-brand-red/90 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-lg"
              >
                Retry
              </button>
            </div>
          ) : (
            /* Main 3D Presentation View */
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">

              {/* Left Column: Active Service Details */}
              <div className="lg:col-span-5 space-y-6 text-left order-2 lg:order-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-5"
                  >
                    {/* Category Label */}
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-white/5 text-white border border-white/10 backdrop-blur-md">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>{activeService.serviceCategory}</span>
                    </div>

                    {/* Title */}
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
                      {activeService.name}
                    </h1>

                    {/* Short Description */}
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-semibold">
                      {activeService.shortDescription}
                    </p>

                    {/* Specifications highlights checklist */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/10">
                      {activeHighlights.map((highlight, index) => (
                        <div key={index} className="flex items-center gap-2.5 text-xs font-bold text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span className="truncate">{highlight}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-wrap items-center gap-4 pt-6">
                      {/* View Details Link */}
                      <Link
                        href={`/services/${activeService.slug}`}
                        className="px-6 py-3 rounded-full bg-white hover:bg-slate-200 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1 shadow-lg transition-all hover:scale-102 cursor-pointer"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>

                      {/* WhatsApp Book Button */}
                      <a
                        href={getWhatsAppLink(activeService)}
                        onClick={(e) => handleWhatsAppClick(e, activeService)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/10 transition-all hover:scale-102 cursor-pointer"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>Book Service</span>
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Column: Interactive 3D Spatial Carousel */}
              <div className="lg:col-span-7 flex flex-col items-center justify-center min-h-[350px] lg:min-h-[460px] relative order-1 lg:order-2">

                {/* 3D Perspective Card Stage */}
                <div
                  className="relative w-full h-[280px] lg:h-[380px] flex items-center justify-center"
                  style={{
                    perspective: "1200px"
                  }}
                >
                  {mainServices.map((service, idx) => {
                    // Circular index calculation for rendering spatial neighboring cards
                    let diff = idx - activeIndex;
                    const len = mainServices.length;

                    if (diff < -Math.floor(len / 2)) diff += len;
                    if (diff > Math.floor(len / 2)) diff -= len;

                    const absDiff = Math.abs(diff);

                    // Render only active card + 2 adjacent cards on each side
                    if (absDiff > 2) return null;

                    // 3D coordinates based on diff and layout (Mobile vs Desktop)
                    const xOffset = isMobile ? diff * 85 : diff * 200;
                    const zOffset = absDiff * -140;
                    const rotateYVal = diff * -25;
                    const scale = 1 - absDiff * 0.12;
                    const opacity = 1 - absDiff * 0.45;

                    const cardTheme = BRAND_THEMES[idx % BRAND_THEMES.length];
                    const isActive = idx === activeIndex;

                    return (
                      <motion.div
                        key={service._id}
                        onClick={() => setActiveIndex(idx)}
                        animate={{
                          x: xOffset,
                          z: zOffset,
                          rotateY: rotateYVal,
                          scale: scale,
                          opacity: opacity,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 24,
                        }}
                        style={{
                          zIndex: 10 - absDiff,
                        }}
                        className={`absolute w-[210px] h-[260px] lg:w-[280px] lg:h-[350px] rounded-3xl overflow-hidden cursor-pointer border flex flex-col justify-end p-5 select-none transition-shadow ${isActive
                          ? `border-white/25 shadow-2xl ${cardTheme.shadow}`
                          : "border-white/10 bg-slate-900/50 backdrop-blur-md opacity-60 hover:opacity-100"
                          }`}
                      >
                        {/* Glow halo inside the active card */}
                        {isActive && (
                          <div
                            className="absolute -top-12 -left-12 w-32 h-32 rounded-full filter blur-2xl opacity-40 pointer-events-none"
                            style={{ backgroundColor: cardTheme.color }}
                          />
                        )}

                        {/* Card Background Service Image */}
                        {service.image?.url ? (
                          <img
                            src={service.image.url}
                            alt={service.name}
                            className="absolute inset-0 w-full h-full object-cover z-0 filter contrast-[1.05]"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-slate-900 z-0" />
                        )}

                        {/* Bottom scrim gradient for contrast */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/65 to-transparent z-10 pointer-events-none" />

                        {/* Card Content Overlay */}
                        <div className="relative z-20 space-y-1">
                          <span className={`text-[8px] lg:text-[9px] font-black uppercase tracking-wider block ${cardTheme.text}`}>
                            {service.serviceCategory}
                          </span>
                          <h3 className="text-xs lg:text-sm font-black text-white line-clamp-1 leading-snug">
                            {service.name}
                          </h3>
                          <p className="text-[10px] text-slate-300 font-semibold line-clamp-2 leading-normal">
                            {service.shortDescription}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Removed bottom navigation arrows and dots */}

              </div>

            </div>
          )}
        </div>
      </section>

      {/* Additional Services Section (Bottom Card Slider) */}
      {bottomServices.length > 0 && (
        <section className="py-20 border-t border-slate-200 dark:border-white/10 relative overflow-hidden bg-slate-100 dark:bg-slate-950/20 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
              <div>
                <span className="text-[10px] uppercase font-black text-slate-500 dark:text-slate-400 tracking-widest block mb-1">
                  Specialized Solutions
                </span>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  More Servicing Portfolios
                </h2>
              </div>

              {/* Arrow navigation for bottom slider */}
              <div className="flex gap-2">
                <button
                  onClick={() => scrollBottomSlider("left")}
                  className="w-9 h-9 rounded-full bg-slate-200 hover:bg-slate-300 dark:bg-white/5 border border-slate-300/40 dark:border-white/10 flex items-center justify-center dark:hover:bg-white/10 dark:hover:border-white/20 text-slate-700 dark:text-white transition-all cursor-pointer shadow-sm"
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="w-4.5 h-4.5" />
                </button>
                <button
                  onClick={() => scrollBottomSlider("right")}
                  className="w-9 h-9 rounded-full bg-slate-200 hover:bg-slate-300 dark:bg-white/5 border border-slate-300/40 dark:border-white/10 flex items-center justify-center dark:hover:bg-white/10 dark:hover:border-white/20 text-slate-700 dark:text-white transition-all cursor-pointer shadow-sm"
                  aria-label="Scroll right"
                >
                  <ChevronRight className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            {/* Scrollable container for bottom services */}
            <div
              ref={bottomScrollContainerRef}
              className="flex gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory py-4"
            >
              {bottomServices.map((service, idx) => {
                const cardTheme = BRAND_THEMES[(idx + 5) % BRAND_THEMES.length];
                return (
                  <motion.div
                    key={service._id}
                    onClick={() => router.push(`/services/${service.slug}`)}
                    whileHover={{
                      y: -6,
                      borderColor: `${cardTheme.color}80`,
                      boxShadow: `0 15px 30px -10px ${cardTheme.glow}`,
                    }}
                    transition={{ duration: 0.3 }}
                    className="relative w-[300px] h-[370px] rounded-[28px] overflow-hidden border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/30 flex flex-col justify-between p-5 snap-start shrink-0 cursor-pointer shadow-sm"
                  >
                    <div>
                      {/* Image container - white background to blend nicely with product catalog photos */}
                      <div className="relative w-full h-[160px] rounded-2xl overflow-hidden mb-4 bg-white flex items-center justify-center p-3 border border-slate-100 dark:border-white/5">
                        {service.image?.url ? (
                          <img
                            src={service.image.url}
                            alt={service.name}
                            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full bg-slate-900" />
                        )}
                        <span className="absolute top-2.5 right-2.5 text-[8px] font-black px-2.5 py-1 bg-slate-950/85 text-white rounded-full border border-white/10 uppercase tracking-widest">
                          {service.serviceCategory}
                        </span>
                      </div>

                      {/* Header */}
                      <h3 className="text-sm font-black text-slate-800 dark:text-white line-clamp-1 leading-snug">
                        {service.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold line-clamp-2 leading-relaxed mt-1.5">
                        {service.shortDescription}
                      </p>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-3 mt-4 pt-4 border-t border-slate-150 dark:border-white/5 w-full">
                      <Link
                        href={`/services/${service.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="flex-1 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white dark:hover:bg-slate-250 text-slate-700 dark:text-slate-950 font-black text-[10px] uppercase tracking-wider text-center flex items-center justify-center gap-1 transition-all cursor-pointer shadow-sm hover:scale-102"
                      >
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <a
                        href={getWhatsAppLink(service)}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleWhatsAppClick(e, service);
                        }}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white transition-all cursor-pointer flex items-center justify-center shadow-md hover:scale-105"
                        title="Book Service"
                      >
                        <ShoppingBag className="w-4 h-4" />
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
