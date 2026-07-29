"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Phone,
  Sparkles,
  CheckCircle2,
  Shield,
  Wrench,
  HelpCircle,
  Building,
  MapPin,
  Award,
  Zap,
  Star,
} from "lucide-react";
import Link from "next/link";
import { CONTACT_INFO } from "@/lib/constants/contact";
import BrandBadges from "../components/BrandBadges";
import TechIllustration from "../components/TechIllustration";

/* ── tiny helpers ─────────────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
});

const stagger = {
  animate: { transition: { staggerChildren: 0.12 } },
};

const SERVICES = [
  {
    href: "/services",
    icon: Wrench,
    title: "Our Services",
    desc: "Printer repairs, laptop fixes, CCTV installations & AMC packages.",
    color: "blue",
  },
  {
    href: "/faqs",
    icon: HelpCircle,
    title: "Troubleshooting FAQs",
    desc: "Fast, engineer-verified answers for common device errors.",
    color: "red",
  },
  {
    href: "/about",
    icon: Building,
    title: "About PC Infotech",
    desc: "20+ year legacy of precision component repair in Surat.",
    color: "blue",
  },
  {
    href: "/contact",
    icon: Phone,
    title: "Contact & Support",
    desc: "Reach our engineers directly or book a doorstep visit.",
    color: "red",
  },
];

/* ─────────────────────────────────────────────────────────────────── */
export default function Home() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 400], [0, -60]);

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden hero-bg">
        {/* Background Video */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {/* Video element – plays from start and loops before the ending logo (cutting off the last 5 seconds) */}
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/video/hp_smart_tank_5000.jfif"
            className="w-full h-full object-cover"
            onTimeUpdate={(e) => {
              const video = e.currentTarget;
              // If video reaches 8 seconds before the end (cutting off the logo), loop back to start (0s)
              if (video.duration && video.currentTime >= video.duration - 8) {
                video.currentTime = 0;
              }
            }}
          >
            <source src="/video/hp_smart_tank_5000.mp4" type="video/mp4" />
          </video>
          {/* Overlay – dark tint so white/colored text is easy to read */}
          <div className="absolute inset-0 bg-black/40 pointer-events-none" />
        </div>

        <motion.div
          style={{ y: heroY }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-20 lg:py-28"
        >
          <div className="grid lg:grid-cols-12 gap-14 items-center">
            {/* ── LEFT: headline ── */}
            <motion.div
              className="lg:col-span-7 text-center lg:text-left"
              variants={stagger}
              initial="initial"
              animate="animate"
            >
              {/* badge */}
              <motion.div {...fadeUp(0)}>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-brand-blue/10 text-brand-blue dark:bg-brand-red/15 dark:text-brand-red border border-brand-blue/20 dark:border-brand-red/25 mb-6">
                  <motion.span
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                  </motion.span>
                  Surat&apos;s Most Trusted IT Specialists · Est. 2006
                </span>
              </motion.div>

              {/* headline */}
              <motion.h1
                {...fadeUp(0.1)}
                className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-6"
              >
                <span className="text-slate-900 dark:text-white">Professional</span>
                <br />
                <span className="font-black">
                  <span className="text-[#0096d6]">HP</span>
                  <span className="text-slate-900 dark:text-white"> & </span>
                  <span className="text-[#c41230]">Canon</span>
                </span>
                <br />
                <span className="text-slate-900 dark:text-white text-4xl sm:text-5xl lg:text-6xl font-extrabold">
                  Device Service
                </span>
              </motion.h1>

              {/* sub */}
              <motion.p
                {...fadeUp(0.2)}
                className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8"
              >
                Specialized printer repairs, laptop troubleshooting, CCTV installations
                & AMC packages. Quick, reliable support at your doorstep in Surat.
              </motion.p>

              {/* CTAs */}
              <motion.div
                {...fadeUp(0.3)}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/services"
                    className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-brand-blue text-white font-bold text-base shadow-lg shadow-brand-blue/30 hover:shadow-brand-blue/50 hover:bg-brand-blue-dark transition-all"
                  >
                    <Wrench className="w-5 h-5" />
                    <span>View Services</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                  <a
                    href={`tel:${CONTACT_INFO.phone}`}
                    className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-brand-red text-white font-bold text-base shadow-lg shadow-brand-red/30 hover:shadow-brand-red/50 hover:bg-brand-red-dark transition-all pulse-action"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Call an Engineer</span>
                  </a>
                </motion.div>
              </motion.div>

              {/* trust checklist */}
              <motion.div
                {...fadeUp(0.4)}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3"
              >
                {["Same-day Service", "Genuine Spares Only", "Doorstep Pick-up"].map((t) => (
                  <span key={t} className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0" />
                    {t}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            {/* ── RIGHT: Tech Interactive Illustration ── */}
            <motion.div
              className="lg:col-span-5 flex justify-center w-full"
              initial={{ opacity: 0, x: 50, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            >
              <TechIllustration />
            </motion.div>
          </div>
        </motion.div>

        {/* scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-xs text-slate-400 font-semibold tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-brand-blue to-brand-red" />
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════ BRAND BADGES */}
      <BrandBadges />

      {/* ═══════════════════════════════════════════════ WHY US STRIP */}
      <section className="py-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="bg-gradient-to-r from-brand-blue via-[#1e5878] to-brand-red rounded-[2rem] p-8 md:p-10 shadow-xl shadow-brand-blue/10 border border-white/10"
          >
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-8 gap-x-4 lg:gap-0 w-full text-white items-center">
              {[
                { icon: Shield, value: "ISO", label: "Certified Center" },
                { icon: Award, value: "20+", label: "Years Experience" },
                { icon: Zap, value: "Express", label: "Same-Day Fix" },
                { icon: MapPin, value: "6", label: "Surat Branches" },
                { icon: Star, value: "4.9 ★", label: "Customer Rating" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className={`flex flex-col lg:flex-row items-center text-center lg:text-left gap-3 lg:gap-4 px-2 lg:px-8 ${i < 4 ? "lg:border-r lg:border-white/15" : ""
                    } ${i === 4 ? "col-span-2 md:col-span-1 lg:col-span-1" : ""
                    }`}
                >
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="p-2.5 sm:p-3 bg-white/10 rounded-2xl shrink-0"
                  >
                    <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
                  </motion.div>
                  <div className="flex flex-col items-center lg:items-start">
                    <div className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight">{stat.value}</div>
                    <div className="text-[10px] md:text-xs text-white/80 font-bold tracking-wide uppercase mt-0.5 leading-tight">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════ PORTALS */}
      <section className="py-24 relative overflow-hidden">
        {/* section bg blob */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-blue/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-brand-red/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* heading */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 dark:text-brand-red border border-brand-blue/15 dark:border-brand-red/20 mb-4">
              Everything You Need
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
              Comprehensive Support{" "}
              <span className="gradient-text">At Your Fingertips</span>
            </h2>
            <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              Navigate our specialized portals to estimate repairs, view pricing, browse our history, or make payments.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map(({ href, icon: Icon, title, desc, color }, i) => (
              <motion.div
                key={href}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group"
              >
                <Link
                  href={href}
                  className="flex flex-col h-full glass-panel p-7 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 hover:border-brand-blue/30 dark:hover:border-brand-red/30 transition-all shadow-sm hover:shadow-xl hover:shadow-brand-blue/10 dark:hover:shadow-brand-red/10"
                >
                  <motion.div
                    className={`p-3.5 rounded-2xl w-fit mb-5 ${color === "blue"
                        ? "bg-brand-blue/10 text-brand-blue"
                        : "bg-brand-red/10 text-brand-red"
                      }`}
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.4 }}
                  >
                    <Icon className="w-6 h-6" />
                  </motion.div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-brand-blue dark:group-hover:text-brand-red transition-colors">
                    {title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed flex-1 mb-5">
                    {desc}
                  </p>

                  <span className={`text-xs font-bold flex items-center gap-1.5 ${color === "blue" ? "text-brand-blue" : "text-brand-red"}`}>
                    <span>Explore</span>
                    <motion.div
                      className="group-hover:translate-x-2 transition-transform"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </motion.div>
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════ CTA BANNER */}
      <section className="py-20 relative overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-brand-blue via-[#1e5878] to-brand-red"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        />
        {/* bokeh circles */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/5"
            style={{
              width: `${80 + i * 60}px`,
              height: `${80 + i * 60}px`,
              top: `${10 + i * 15}%`,
              left: `${5 + i * 18}%`,
            }}
            animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.7 }}
          />
        ))}

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-white/70 text-sm font-bold uppercase tracking-widest mb-3">
              Ready to fix your device?
            </p>
            <h2 className="text-3xl sm:text-5xl font-black text-white mb-5">
              Get Expert Help Today —{" "}
              <span className="text-yellow-300">Same Day!</span>
            </h2>
            <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
              Call our engineers now or walk in to any of our 6 Surat locations. No appointment needed.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href={`tel:${CONTACT_INFO.phone}`}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 px-9 py-4 rounded-2xl bg-white text-brand-blue font-black text-base shadow-xl hover:shadow-2xl transition-all"
              >
                <Phone className="w-5 h-5" />
                <span>Call: {CONTACT_INFO.phone}</span>
              </motion.a>
              <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-2.5 px-9 py-4 rounded-2xl bg-white/15 border border-white/30 text-white font-bold text-base hover:bg-white/25 transition-all"
                >
                  <MapPin className="w-5 h-5" />
                  <span>Find Nearest Branch</span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
