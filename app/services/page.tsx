"use client";

import React from "react";
import ServicesGrid from "../../components/ServicesGrid";
import { Sparkles, ShieldCheck, HelpCircle } from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#0b0f17] min-h-screen">
      {/* Page Header */}
      <section className="relative py-12 bg-white dark:bg-[#080c12] border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 dark:text-brand-red mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>IT & Hardware Repair Center</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Our Servicing Portfolios
          </h1>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400 max-w-3xl">
            Choose from a wide variety of hardware services. From LaserJet fuser calibrations to chip-level laptop logic board repairs, we use certified replacement components.
          </p>
        </div>
      </section>

      {/* Services Grid Component */}
      <ServicesGrid />

      {/* Quality Guarantees / Store Policies */}
      <section className="py-12 bg-slate-100/50 dark:bg-[#080c12]/40 border-t border-slate-200/30 dark:border-slate-800/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white dark:bg-slate-900/60 rounded-2xl border border-slate-200/40 dark:border-slate-800/80 flex gap-4">
              <div className="p-3 bg-brand-blue/10 rounded-xl text-brand-blue h-fit shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 dark:text-slate-200">100% Genuine Spares</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  We use verified OEM replacement components for HP & Canon hardware setups to ensure printing longevity and laptop reliability.
                </p>
              </div>
            </div>

            <div className="p-6 bg-white dark:bg-slate-900/60 rounded-2xl border border-slate-200/40 dark:border-slate-800/80 flex gap-4">
              <div className="p-3 bg-brand-red/10 rounded-xl text-brand-red h-fit shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 dark:text-slate-200">Certified Engineers</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Our service engineers have extensive training in logic card micro-soldering, roller timing adjustments, and router debugging.
                </p>
              </div>
            </div>

            <div className="p-6 bg-white dark:bg-slate-900/60 rounded-2xl border border-slate-200/40 dark:border-slate-800/80 flex gap-4">
              <div className="p-3 bg-brand-blue/10 rounded-xl text-brand-blue h-fit shrink-0">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 dark:text-slate-200">Post-Repair Support</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Every device we service goes through rigorous printing and computing diagnostics before dispatch, backed by store service warranty.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
