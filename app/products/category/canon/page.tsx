"use client";

import React from "react";
import { PRODUCTS } from "../../../../data/mockData";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, ShieldCheck, Droplet, Printer, RefreshCw } from "lucide-react";
import Link from "next/link";

export default function CanonCategoryPage() {
  const canonProducts = PRODUCTS.filter((p) => p.brand === "Canon");

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#0b0f17] min-h-screen">
      
      {/* Brand Hero Banner */}
      <section className="relative py-20 bg-gradient-to-r from-[#E30613] to-rose-600 text-white overflow-hidden shadow-inner">
        <div className="absolute inset-0 bg-grid-white/[0.04] bg-[size:32px_32px]" />
        
        {/* Mock holographic circle */}
        <div className="absolute top-1/2 right-1/10 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full flex items-center justify-center p-6 border border-white/10 shrink-0">
          <img
            src="/image/canon_image.webp"
            alt="Canon Brand Logo"
            className="w-40 h-40 object-contain invert brightness-0"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/15 text-white mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Canon Imaging & Service Specialists</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-none">
            Canon Service & Device Hub
          </h1>
          <p className="mt-4 text-base text-rose-100 max-w-2xl leading-relaxed font-semibold">
            Dedicated laboratory support for Canon PIXMA/MAXIFY photo ink tank systems, heavy-duty imageRUNNER office copiers, and original GI-790 ink supplies.
          </p>
        </div>
      </section>

      {/* Canon Specialized Support Categories */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Canon Specialized Support
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
            Professional printhead diagnostics, waste ink pad reset utility, and original photo-grade ink cartridges in Adajan.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 flex flex-col justify-between">
            <div>
              <Droplet className="w-8 h-8 text-rose-500 mb-4" />
              <h3 className="text-base font-bold text-slate-800 dark:text-white mb-2">Printhead Unclogging</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">
                Ultrasonic clearing of dry printheads (CA91/CA92) and empty ink tubes priming to restore grids.
              </p>
            </div>
            <Link
              href="/diagnostic"
              className="text-xs font-bold text-rose-500 hover:underline flex items-center gap-1 mt-6"
            >
              <span>Diagnose Nozzle Check</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 flex flex-col justify-between">
            <div>
              <Printer className="w-8 h-8 text-rose-500 mb-4" />
              <h3 className="text-base font-bold text-slate-800 dark:text-white mb-2">imageRUNNER Copiers</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">
                On-site support for A3 digital copiers. Maintenance contract setups and developer/drum checks.
              </p>
            </div>
            <Link
              href="/services"
              className="text-xs font-bold text-rose-500 hover:underline flex items-center gap-1 mt-6"
            >
              <span>View Copier Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 flex flex-col justify-between">
            <div>
              <RefreshCw className="w-8 h-8 text-rose-500 mb-4" />
              <h3 className="text-base font-bold text-slate-800 dark:text-white mb-2">Ink Pad Reset (5B00)</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">
                Resetting waste ink pad counter lockouts and cleaning internal absorbers. Completed in 2 hours.
              </p>
            </div>
            <Link
              href="/contact"
              className="text-xs font-bold text-rose-500 hover:underline flex items-center gap-1 mt-6"
            >
              <span>Contact for Reset</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Product Catalog Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8 border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
            <h2 className="text-xl font-extrabold text-slate-800 dark:text-white">
              Canon Featured Hardware Catalog
            </h2>
            <Link
              href="/products"
              className="text-xs font-bold text-rose-500 hover:underline flex items-center gap-1"
            >
              <span>All Products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {canonProducts.map((p) => (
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
                    className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-950 hover:bg-[#E30613] hover:text-white text-xs font-bold transition-all flex items-center gap-1"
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
