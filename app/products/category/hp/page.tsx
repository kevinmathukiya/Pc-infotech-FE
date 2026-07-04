"use client";

import React from "react";
import { PRODUCTS } from "../../../../data/mockData";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, ShieldCheck, Laptop, Printer, Wrench } from "lucide-react";
import Link from "next/link";

export default function HPCategoryPage() {
  const hpProducts = PRODUCTS.filter((p) => p.brand === "HP");

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#0b0f17] min-h-screen">
      
      {/* Brand Hero Banner */}
      <section className="relative py-20 bg-gradient-to-r from-sky-600 to-[#0096D6] text-white overflow-hidden shadow-inner">
        <div className="absolute inset-0 bg-grid-white/[0.04] bg-[size:32px_32px]" />
        
        {/* Mock holographic circle */}
        <div className="absolute top-1/2 right-1/10 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full flex items-center justify-center p-6 border border-white/10 shrink-0">
          <img
            src="/image/hp_image.webp"
            alt="HP Brand Logo"
            className="w-40 h-40 object-contain invert brightness-0"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/15 text-white mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>HP Certified Servicing & Products</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-none">
            HP Service & Device Hub
          </h1>
          <p className="mt-4 text-base text-sky-100 max-w-2xl leading-relaxed font-semibold">
            Surat's dedicated center for HP LaserJet print engines, ProBook and EliteBook computing systems, and genuine Hewlett-Packard replacement parts.
          </p>
        </div>
      </section>

      {/* HP Specialized Support Categories */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            HP Dedicated Tech Services
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
            Professional logic board diagnostics, printhead calibration, and memory upgrades performed inside Surat's cleanest repair labs.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 flex flex-col justify-between">
            <div>
              <Printer className="w-8 h-8 text-sky-500 mb-4" />
              <h3 className="text-base font-bold text-slate-800 dark:text-white mb-2">LaserJet Diagnostics</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">
                Solving paper jams, roller friction loss, faded printing, formatter chip updates, and waste ink absorber resets.
              </p>
            </div>
            <Link
              href="/diagnostic"
              className="text-xs font-bold text-sky-500 hover:underline flex items-center gap-1 mt-6"
            >
              <span>Diagnose Printer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 flex flex-col justify-between">
            <div>
              <Laptop className="w-8 h-8 text-sky-500 mb-4" />
              <h3 className="text-base font-bold text-slate-800 dark:text-white mb-2">Computing Support</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">
                Replacement screens, original keyboards, structural hinge repair, and micro-soldering fixes for ProBook/Pavilion.
              </p>
            </div>
            <Link
              href="/services"
              className="text-xs font-bold text-sky-500 hover:underline flex items-center gap-1 mt-6"
            >
              <span>View Laptop Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 flex flex-col justify-between">
            <div>
              <Wrench className="w-8 h-8 text-sky-500 mb-4" />
              <h3 className="text-base font-bold text-slate-800 dark:text-white mb-2">Genuine HP Spares</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">
                Direct stockists of original HP batteries, power bricks, fusers, separation pads, and 12A/88A toners.
              </p>
            </div>
            <Link
              href="/spareparts"
              className="text-xs font-bold text-sky-500 hover:underline flex items-center gap-1 mt-6"
            >
              <span>Browse HP Spares</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Product Catalog Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8 border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
            <h2 className="text-xl font-extrabold text-slate-800 dark:text-white">
              HP Featured Hardware Catalog
            </h2>
            <Link
              href="/products"
              className="text-xs font-bold text-sky-500 hover:underline flex items-center gap-1"
            >
              <span>All Products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {hpProducts.map((p) => (
              <div
                key={p.id}
                className="glass-panel p-6 rounded-[28px] border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 flex flex-col justify-between hover:shadow-lg transition-all duration-300 group"
              >
                <div>
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950/80 flex items-center justify-center p-6 mb-4">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="max-h-full object-contain transform group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-800 dark:text-white line-clamp-1">
                    {p.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {p.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/40 dark:border-slate-800/40 flex items-center justify-between">
                  <span className="text-lg font-black text-slate-800 dark:text-white">{p.price}</span>
                  <Link
                    href={`/products/${p.id}`}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-950 hover:bg-[#0096D6] hover:text-white text-xs font-bold transition-all flex items-center gap-1"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
