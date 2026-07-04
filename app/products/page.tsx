"use client";

import React, { useState } from "react";
import { PRODUCTS, Product } from "../../data/mockData";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Search, Layers, SlidersHorizontal, ArrowRight, Laptop, Printer } from "lucide-react";
import Link from "next/link";

export default function ProductsPage() {
  const [selectedBrand, setSelectedBrand] = useState<"All" | "HP" | "Canon">("All");
  const [selectedCategory, setSelectedCategory] = useState<"All" | "printer" | "laptop">("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesBrand = selectedBrand === "All" || p.brand === selectedBrand;
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBrand && matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#0b0f17] min-h-screen">
      {/* Header */}
      <section className="relative py-16 bg-white dark:bg-[#080c12] border-b border-slate-200/50 dark:border-slate-800/50 overflow-hidden">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-brand-blue/5 rounded-full filter blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 dark:text-brand-red mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Premium Business Hardware</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            HP & Canon Hardware Catalog
          </h1>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            Browse our curated selection of high-yield LaserJet printers, InkTank systems, and premium business laptops. Certified hardware backing with official service warranties in Surat.
          </p>
        </div>
      </section>

      {/* Catalog & Filter Section */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Sidebar Filters */}
          <div className="lg:col-span-3 space-y-6">
            <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-slate-200/40 dark:border-slate-800/40 text-slate-800 dark:text-white font-bold">
                <SlidersHorizontal className="w-4 h-4 text-brand-blue dark:text-brand-red" />
                <span className="text-sm uppercase tracking-wider">Filters</span>
              </div>

              {/* Brand Filter */}
              <div>
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-3">Brand</span>
                <div className="flex flex-col gap-2">
                  {(["All", "HP", "Canon"] as const).map((b) => (
                    <button
                      key={b}
                      onClick={() => setSelectedBrand(b)}
                      className={`py-2 px-4 rounded-xl text-xs font-bold text-left transition-all cursor-pointer ${
                        selectedBrand === b
                          ? "bg-brand-blue text-white dark:bg-brand-red"
                          : "bg-slate-50 dark:bg-slate-950/60 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                      }`}
                    >
                      {b === "All" ? "All Brands" : `${b} Hardware`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-3">Category</span>
                <div className="flex flex-col gap-2">
                  {(["All", "printer", "laptop"] as const).map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedCategory(c)}
                      className={`py-2 px-4 rounded-xl text-xs font-bold text-left transition-all cursor-pointer ${
                        selectedCategory === c
                          ? "bg-brand-blue text-white dark:bg-brand-red"
                          : "bg-slate-50 dark:bg-slate-950/60 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                      }`}
                    >
                      {c === "All" ? "All Categories" : c === "printer" ? "Printers & Copiers" : "Laptops & PCs"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Grid and Search */}
          <div className="lg:col-span-9 space-y-6">
            {/* Search and Counts */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <span className="text-xs text-slate-500 font-bold">
                Showing {filteredProducts.length} items
              </span>
              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:border-brand-blue dark:focus:border-brand-red focus:ring-1 focus:ring-brand-blue dark:focus:ring-brand-red"
                />
              </div>
            </div>

            {/* Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              <AnimatePresence>
                {filteredProducts.map((p) => {
                  return (
                    <motion.div
                      key={p.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="glass-panel p-6 rounded-[28px] border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                    >
                      <div>
                        {/* Image wrapper */}
                        <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950/80 border border-slate-100 dark:border-slate-800 flex items-center justify-center p-6 mb-4">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="max-h-full object-contain transform group-hover:scale-105 transition-transform duration-300"
                          />
                          <span
                            className={`absolute top-3 right-3 text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                              p.brand === "HP"
                                ? "bg-sky-500/10 text-sky-600 dark:text-sky-400"
                                : "bg-red-500/10 text-red-600 dark:text-red-400"
                            }`}
                          >
                            {p.brand}
                          </span>
                        </div>

                        {/* Title & Desc */}
                        <h3 className="text-base font-extrabold text-slate-800 dark:text-white line-clamp-1 group-hover:text-brand-blue dark:group-hover:text-brand-red transition-colors">
                          {p.name}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                          {p.desc}
                        </p>
                      </div>

                      {/* Footer Actions */}
                      <div className="mt-6 pt-4 border-t border-slate-200/40 dark:border-slate-800/40 flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="text-[10px] text-slate-400 uppercase font-semibold">Price Indicator</span>
                          <span className="text-lg font-black text-slate-800 dark:text-white">{p.price}</span>
                        </div>

                        <Link
                          href={`/products/${p.id}`}
                          className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-950 hover:bg-brand-blue hover:text-white dark:hover:bg-brand-red border border-slate-200/40 dark:border-slate-800 text-xs font-bold transition-all flex items-center gap-1 group-hover:border-transparent"
                        >
                          <span>Details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Empty state */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-slate-500 dark:text-slate-400 font-semibold text-sm">
                  No products match your active search filters.
                </p>
                <button
                  onClick={() => {
                    setSelectedBrand("All");
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="mt-3 text-xs font-bold text-brand-blue dark:text-brand-red hover:underline"
                >
                  Reset all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
