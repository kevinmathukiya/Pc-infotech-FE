"use client";

import React, { useState, useEffect } from "react";
import { productService, brandService, categoryService, IProduct, IBrand, ICategory } from "../../lib/api";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Search, SlidersHorizontal, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function ProductsPage() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [brands, setBrands] = useState<IBrand[]>([]);
  const [categories, setCategories] = useState<ICategory[]>([]);
  
  const [selectedBrand, setSelectedBrand] = useState<string>("All");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalProducts, setTotalProducts] = useState<number>(0);
  const limit = 8;

  // Load brands and categories on mount
  useEffect(() => {
    const loadFilters = async () => {
      try {
        const [brandRes, catRes] = await Promise.all([
          brandService.getAllBrands(),
          categoryService.getAllCategories(),
        ]);
        if (brandRes.success) {
          setBrands(brandRes.data.brands);
        }
        if (catRes.success) {
          setCategories(catRes.data.categories);
        }
      } catch (err) {
        console.error("Failed to load filters", err);
      }
    };
    loadFilters();
  }, []);

  // Reset category filter if it does not belong to the selected brand
  useEffect(() => {
    if (selectedBrand !== "All" && selectedCategory !== "All") {
      const activeCat = categories.find((c) => c._id === selectedCategory);
      if (activeCat) {
        const catBrandId = typeof activeCat.brand === "string" ? activeCat.brand : activeCat.brand?._id;
        if (catBrandId !== selectedBrand) {
          setSelectedCategory("All");
        }
      }
    }
  }, [selectedBrand, categories, selectedCategory]);

  // Reset page to 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedBrand, selectedCategory, searchQuery]);

  // Load products based on query states and page
  useEffect(() => {
    let active = true;
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params: any = {
          page: currentPage,
          limit: limit,
        };
        if (selectedBrand !== "All") params.brand = selectedBrand;
        if (selectedCategory !== "All") params.category = selectedCategory;
        if (searchQuery) params.search = searchQuery;

        const response = await productService.getAllProducts(params);
        if (active) {
          if (response.success) {
            setProducts(response.data.products || []);
            setTotalProducts(response.data.total || 0);
            setTotalPages(Math.ceil((response.data.total || 0) / limit));
            setError(null);
          } else {
            setError(response.message || "Failed to load products.");
          }
        }
      } catch (err: any) {
        if (active) {
          setError(err.message || "Failed to load products.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    const timer = setTimeout(() => {
      fetchProducts();
    }, 400);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [selectedBrand, selectedCategory, searchQuery, currentPage]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getFilteredCategories = () => {
    if (selectedBrand === "All") return categories;
    return categories.filter((cat) => {
      const catBrandId = typeof cat.brand === "string" ? cat.brand : cat.brand?._id;
      return catBrandId === selectedBrand;
    });
  };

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
                  <button
                    onClick={() => setSelectedBrand("All")}
                    className={`py-2 px-4 rounded-xl text-xs font-bold text-left transition-all cursor-pointer ${
                      selectedBrand === "All"
                        ? "bg-brand-blue text-white dark:bg-brand-red"
                        : "bg-slate-50 dark:bg-slate-950/60 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                    }`}
                  >
                    All Brands
                  </button>
                  {brands.map((b) => (
                    <button
                      key={b._id}
                      onClick={() => setSelectedBrand(b._id)}
                      className={`py-2 px-4 rounded-xl text-xs font-bold text-left transition-all cursor-pointer ${
                        selectedBrand === b._id
                          ? "bg-brand-blue text-white dark:bg-brand-red"
                          : "bg-slate-50 dark:bg-slate-950/60 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                      }`}
                    >
                      {b.name} Hardware
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-3">Category</span>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => setSelectedCategory("All")}
                    className={`py-2 px-4 rounded-xl text-xs font-bold text-left transition-all cursor-pointer ${
                      selectedCategory === "All"
                        ? "bg-brand-blue text-white dark:bg-brand-red"
                        : "bg-slate-50 dark:bg-slate-950/60 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                    }`}
                  >
                    All Categories
                  </button>
                  {getFilteredCategories().map((c) => (
                    <button
                      key={c._id}
                      onClick={() => setSelectedCategory(c._id)}
                      className={`py-2 px-4 rounded-xl text-xs font-bold text-left transition-all cursor-pointer ${
                        selectedCategory === c._id
                          ? "bg-brand-blue text-white dark:bg-brand-red"
                          : "bg-slate-50 dark:bg-slate-950/60 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                      }`}
                    >
                      {c.name}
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
                {loading ? "Searching..." : `Showing ${Math.min((currentPage - 1) * limit + 1, totalProducts)} to ${Math.min(currentPage * limit, totalProducts)} of ${totalProducts} items`}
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

            {/* Loading & State Render */}
            {loading && products.length === 0 ? (
              <div className="grid sm:grid-cols-2 gap-6 animate-pulse">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="glass-panel p-6 rounded-[28px] bg-white dark:bg-slate-900/50 space-y-4">
                    <div className="aspect-video rounded-2xl bg-slate-200 dark:bg-slate-800" />
                    <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-2/3" />
                    <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-full" />
                    <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-xl w-full" />
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="glass-panel p-8 rounded-3xl border border-red-200 dark:border-red-900/40 bg-red-50/50 dark:bg-red-950/10 text-center">
                <h3 className="text-sm font-bold text-red-600 dark:text-red-400">Error Loading Catalog</h3>
                <p className="text-xs text-slate-500 mt-2 font-semibold">{error}</p>
              </div>
            ) : (
              <>
                {/* Product Grid */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <AnimatePresence mode="popLayout">
                    {products.map((p) => {
                      const brandName = p.brand?.name || "Brand";
                      return (
                        <motion.div
                          key={p._id}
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
                                src={p.thumbnail?.url || p.images?.[0]?.url || "/image/hp_image.webp"}
                                alt={p.name}
                                className="max-h-full object-contain transform group-hover:scale-105 transition-transform duration-300"
                              />
                              <span
                                className={`absolute top-3 right-3 text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                                  brandName.toLowerCase() === "hp"
                                    ? "bg-sky-500/10 text-sky-600 dark:text-sky-400"
                                    : "bg-red-500/10 text-red-600 dark:text-red-400"
                                }`}
                              >
                                {brandName}
                              </span>
                            </div>

                            {/* Title & Desc */}
                            <h3 className="text-base font-extrabold text-slate-800 dark:text-white line-clamp-1 group-hover:text-brand-blue dark:group-hover:text-brand-red transition-colors">
                              {p.name}
                            </h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed font-medium">
                              {p.shortDescription}
                            </p>
                          </div>

                          {/* Footer Actions */}
                          <div className="mt-6 pt-4 border-t border-slate-200/40 dark:border-slate-800/40 flex items-center justify-between">
                            <div className="flex flex-col">
                              <span className="text-[10px] text-slate-450 uppercase font-semibold">Price Indicator</span>
                              <span className="text-lg font-black text-slate-800 dark:text-white">
                                {formatPrice(p.price)}
                              </span>
                            </div>

                            <Link
                              href={`/products/${p.slug}`}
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

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-slate-200/40 dark:border-slate-800/40 mt-8">
                    <span className="text-xs font-bold text-slate-450 dark:text-slate-500">
                      Showing {Math.min((currentPage - 1) * limit + 1, totalProducts)} to {Math.min(currentPage * limit, totalProducts)} of {totalProducts} items
                    </span>
                    
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-slate-650 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:hover:bg-transparent dark:disabled:hover:bg-transparent transition-all cursor-pointer"
                        aria-label="Previous Page"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      <div className="flex items-center gap-1.5">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`w-9 h-9 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center justify-center ${
                              currentPage === page
                                ? "bg-brand-blue text-white shadow-md dark:bg-brand-red scale-105"
                                : "bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-400 hover:border-slate-400 dark:hover:border-slate-600 hover:scale-102"
                            }`}
                          >
                            {page}
                          </button>
                        ))}
                      </div>

                      <button
                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-slate-650 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:hover:bg-transparent dark:disabled:hover:bg-transparent transition-all cursor-pointer"
                        aria-label="Next Page"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Empty state */}
            {products.length === 0 && !loading && (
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
