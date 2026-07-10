"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Phone, 
  Sparkles, 
  CheckCircle2, 
  Shield, 
  Wrench, 
  Clock, 
  Users,
  HelpCircle,
  Building
} from "lucide-react";
import Link from "next/link";
import BrandBadges from "../components/BrandBadges";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* HERO SECTION */}
      <section className="relative py-16 lg:py-24 overflow-hidden flex items-center bg-slate-50 dark:bg-[#0b0f17]">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 bg-grid-slate-900/[0.02] bg-[size:32px_32px] dark:bg-grid-slate-100/[0.01]" />
        <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-brand-blue/10 rounded-full filter blur-3xl opacity-70 animate-pulse pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-brand-red/10 rounded-full filter blur-3xl opacity-70 animate-pulse pointer-events-none" style={{ animationDelay: "2s" }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Headline & Action */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 dark:text-brand-red"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Surat's Most Trusted IT Specialists Since 2006</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-slate-900 dark:text-white"
              >
                Professional Service for <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-red font-black">
                  HP & Canon Devices
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="max-w-2xl mx-auto lg:mx-0 text-lg sm:text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-medium"
              >
                Specialized printer repairing, laptop troubleshooting, CCTV integrations, and annual maintenance (AMC) packages. Get quick, reliable support at your doorstep in Surat.
              </motion.p>

              {/* Hero CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2"
              >
                <Link
                  href="/faqs"
                  className="px-8 py-4 rounded-2xl bg-brand-blue text-white font-bold text-base hover:bg-brand-blue-dark transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/30 active:scale-98"
                >
                  <span>Troubleshooting FAQs</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:9925435034"
                  className="px-8 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-bold text-base hover:border-brand-red/30 dark:hover:border-brand-red/30 transition-all flex items-center justify-center gap-2 shadow-md hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <Phone className="w-4 h-4" />
                  <span>Talk to Engineer</span>
                </a>
              </motion.div>

              {/* Micro checklist items */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 pt-6 text-sm text-slate-500 dark:text-slate-400 font-semibold"
              >
                <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                  <CheckCircle2 className="w-4.5 h-4.5 text-brand-red shrink-0" />
                  <span>Same-day Service</span>
                </div>
                <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                  <CheckCircle2 className="w-4.5 h-4.5 text-brand-red shrink-0" />
                  <span>Genuine Spares Only</span>
                </div>
                <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                  <CheckCircle2 className="w-4.5 h-4.5 text-brand-red shrink-0" />
                  <span>Doorstep Pick-up</span>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Visual Component Mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative mx-auto max-w-sm sm:max-w-md bg-gradient-to-tr from-brand-blue/10 to-brand-red/10 p-4 rounded-[40px] border border-slate-200/50 dark:border-slate-800/50 shadow-2xl">
                {/* Internal floating mock service summary card */}
                <div className="bg-white dark:bg-slate-900 rounded-[32px] p-6 sm:p-8 space-y-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-red/5 rounded-bl-full pointer-events-none" />

                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/80">
                    <div>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">STORE METRICS</span>
                      <h4 className="text-base font-extrabold text-slate-800 dark:text-white mt-0.5">Service Center Rating</h4>
                    </div>
                    <span className="text-xs font-extrabold px-3 py-1 bg-green-500/10 text-green-600 rounded-full">
                      ACTIVE
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <Users className="w-5 h-5 text-brand-blue mb-2" />
                      <span className="text-xs text-slate-400 block font-semibold">Happy Clients</span>
                      <span className="text-lg font-black text-slate-800 dark:text-white">10K+</span>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <Wrench className="w-5 h-5 text-brand-red mb-2" />
                      <span className="text-xs text-slate-400 block font-semibold">Repairs Done</span>
                      <span className="text-lg font-black text-slate-800 dark:text-white">25K+</span>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <Shield className="w-5 h-5 text-brand-blue mb-2" />
                      <span className="text-xs text-slate-400 block font-semibold">Years in Surat</span>
                      <span className="text-lg font-black text-slate-800 dark:text-white">20+</span>
                    </div>
                    <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800">
                      <Clock className="w-5 h-5 text-brand-red mb-2" />
                      <span className="text-xs text-slate-400 block font-semibold">Avg. Turnaround</span>
                      <span className="text-lg font-black text-slate-800 dark:text-white">2 Hrs</span>
                    </div>
                  </div>

                  <div className="p-4 bg-brand-blue/5 rounded-2xl border border-brand-blue/10 flex items-center justify-between text-xs font-semibold text-brand-blue dark:text-slate-200">
                    <span>Standard Callout Response:</span>
                    <span className="font-bold text-brand-red">Within 1 Hour</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BRANDS & CAPABILITIES SHOWCASE */}
      <BrandBadges />

      {/* SECTION PORTALS (QUICK LINKS TO SUB-PAGES) */}
      <section className="py-20 bg-white dark:bg-[#080c12] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Comprehensive Support At Your Fingertips
            </h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400">
              Navigate through our specialized portals to estimate repairs, view pricing lists, learn about our history, or make digital transactions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Link to Services */}
            <Link
              href="/services"
              className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 hover:border-brand-blue/20 dark:hover:border-brand-red/20 hover:-translate-y-1.5 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="p-3 bg-brand-blue/10 rounded-2xl text-brand-blue w-fit mb-4">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-brand-blue dark:group-hover:text-brand-red transition-colors">
                  Our Services
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                  Check out standard pricing guidelines and detailed summaries for printers, laptops, and CCTV systems.
                </p>
              </div>
              <span className="text-xs font-bold text-brand-blue dark:text-brand-red flex items-center gap-1">
                <span>View Services</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            {/* Link to FAQs */}
            <Link
              href="/faqs"
              className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 hover:border-brand-blue/20 dark:hover:border-brand-red/20 hover:-translate-y-1.5 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="p-3 bg-brand-red/10 rounded-2xl text-brand-red w-fit mb-4">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-brand-blue dark:group-hover:text-brand-red transition-colors">
                  Troubleshooting FAQs
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6 font-semibold">
                  Find fast, verified answers and steps prepared by our technical engineering team for common errors.
                </p>
              </div>
              <span className="text-xs font-bold text-brand-blue dark:text-brand-red flex items-center gap-1">
                <span>View Solution Guides</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            {/* Link to About */}
            <Link
              href="/about"
              className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 hover:border-brand-blue/20 dark:hover:border-brand-red/20 hover:-translate-y-1.5 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="p-3 bg-brand-blue/10 rounded-2xl text-brand-blue w-fit mb-4">
                  <Building className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-brand-blue dark:group-hover:text-brand-red transition-colors">
                  About PC Infotech
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                  Learn about our 20+ year legacy in Surat and check out our precision component repair labs.
                </p>
              </div>
              <span className="text-xs font-bold text-brand-blue dark:text-brand-red flex items-center gap-1">
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            {/* Link to Contact */}
            <Link
              href="/contact"
              className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 hover:border-brand-blue/20 dark:hover:border-brand-red/20 hover:-translate-y-1.5 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="p-3 bg-brand-red/10 rounded-2xl text-brand-red w-fit mb-4">
                  <Phone className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-brand-blue dark:group-hover:text-brand-red transition-colors">
                  Contact & Support
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                  Get directions to our Adajan office, view active lines, or send technical questions to our engineers.
                </p>
              </div>
              <span className="text-xs font-bold text-brand-blue dark:text-brand-red flex items-center gap-1">
                <span>Contact Us</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
