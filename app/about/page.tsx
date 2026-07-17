"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Building } from "lucide-react";
import Logo from "../../components/Logo";

export default function AboutPage() {
  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#0b0f17] min-h-screen">
      {/* Page Header */}
      <section className="relative py-16 bg-white dark:bg-[#080c12] border-b border-slate-200/50 dark:border-slate-800/50 overflow-hidden">
        {/* Ambient blob */}
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-brand-blue/5 rounded-full filter blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 dark:text-brand-red mb-3">
              <Building className="w-3.5 h-3.5" />
              <span>Know Our Company</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              About PC Infotech
            </h1>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-400 max-w-3xl">
              Established in 2006, PC Infotech has been serving Surat&apos;s businesses and residents with component-level repairs and hardware maintenance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Legacy & History content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Monogram card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <div className="glass-panel p-10 rounded-[32px] border border-slate-200/50 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/60 space-y-6 relative shadow-lg">
                <div className="absolute top-4 right-4 text-xs font-extrabold tracking-widest text-slate-400 bg-slate-200/50 dark:bg-slate-800/60 px-3 py-1 rounded-full uppercase">
                  Since 2006
                </div>
                <Logo className="h-16 w-auto" textSize="text-3xl" />
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  PC Infotech (also registered under Logoline Enterprise) has served as Surat&apos;s leading IT diagnostics & engineering center for two decades. We specialize in components repair, chip-level logic board debugging, printer head alignments, fuser re-engineering, and commercial network infrastructure layouts.
                </p>
                <div className="border-t border-slate-200/60 dark:border-slate-800/80 pt-6 grid grid-cols-3 gap-4 text-center">
                  <motion.div whileHover={{ scale: 1.08, y: -2 }} className="cursor-default">
                    <span className="text-2xl font-black text-brand-blue">20+</span>
                    <span className="text-xs text-slate-400 block font-semibold mt-1">Years Support</span>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.08, y: -2 }} className="cursor-default">
                    <span className="text-2xl font-black text-brand-red">100%</span>
                    <span className="text-xs text-slate-400 block font-semibold mt-1">Genuine Parts</span>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.08, y: -2 }} className="cursor-default">
                    <span className="text-2xl font-black text-brand-blue">2 Hour</span>
                    <span className="text-xs text-slate-400 block font-semibold mt-1">Express Fix</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Content text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Surat&apos;s Professional Technology Doctors
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                We handle everything from simple ink cartridge refilling to deep complex server network deployments. Our engineers are formally trained to debug high-tech systems and deliver prompt, satisfactory results.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-red/10 text-brand-red flex items-center justify-center shrink-0 mt-1">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-800 dark:text-slate-200">HP & Canon Calibration Rig</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                      Our store houses calibration tools to clean, repair, test, and align HP/Canon printheads for maximum printing resolution.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-red/10 text-brand-red flex items-center justify-center shrink-0 mt-1">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-800 dark:text-slate-200">Component Level Repair Lab</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                      Instead of costly motherboard replacements, we execute micro-soldering chip-level diagnostics for laptop power ICs, IO boards, and formatter cards.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-red/10 text-brand-red flex items-center justify-center shrink-0 mt-1">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-800 dark:text-slate-200">Comprehensive IT AMC Packages</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                      Protect your organization. We offer proactive periodic visits, system cleanups, surveillance checkups, and router configurations on subscription packages.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
