"use client";
 
import React, { useState, useEffect, useRef } from "react";
import { productService, categoryService, IProduct, ICategory } from "../../lib/api";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Search, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
 
interface ProductCardProps {
  p: IProduct;
  formatPrice: (price: number) => string;
  getProductHighlights: (p: IProduct) => string[];
}
 
function ProductCard({ p, formatPrice, getProductHighlights }: ProductCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
 
  const brandName = p.brand || "Brand";
  const isHP = brandName.toLowerCase() === "hp";
  const brandGlow = isHP ? "rgba(0, 150, 214, 0.12)" : "rgba(227, 6, 19, 0.12)";
  const brandColor = isHP ? "#0096D6" : "#E30613";
  const hoverBorder = isHP ? "hover:border-[#0096D6]/45" : "hover:border-[#E30613]/45";
  const categoryName = p.category?.name || "Hardware";
  const highlights = getProductHighlights(p);

  // All available images, falling back to placeholder if none
  const allImages = p.images?.length > 0
    ? p.images.map((img) => img.url)
    : [(p.thumbnail as { url: string } | undefined)?.url || "/image/hp_image.webp"];

  useEffect(() => {
    if (isHovered && !isExpanded && allImages.length > 1) {
      intervalRef.current = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
      }, 1200);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      if (!isHovered) setCurrentImageIndex(0);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isHovered, isExpanded, allImages.length]);

  return (
    <motion.div
      layout
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{
        y: -6,
        scale: 1.015,
        boxShadow: `0 20px 30px -10px ${brandGlow}`,
      }}
      transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 22 }}
      className={`glass-panel rounded-[28px] border bg-white dark:bg-slate-900/50 flex flex-col justify-between overflow-hidden relative cursor-default transition-all duration-300 h-[390px] w-full ${
        isExpanded
          ? "border-slate-200 dark:border-slate-800"
          : `border-slate-300/60 dark:border-slate-800/80 ${hoverBorder}`
      }`}
    >
      <AnimatePresence mode="wait">
        {!isExpanded ? (
          // State A: Full-bleed image card
          <motion.div
            key="image-view"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 h-full w-full overflow-hidden"
          >
            {/* Full-card crossfade image */}
            <div className="absolute inset-0 z-0">
              <AnimatePresence mode="sync">
                <motion.img
                  key={allImages[currentImageIndex]}
                  src={allImages[currentImageIndex]}
                  alt={`${p.name} view ${currentImageIndex + 1}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Brand Badge — top right */}
            <div className="absolute top-3 right-3 z-20">
              <span
                className="text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider text-white shadow-sm"
                style={{ backgroundColor: brandColor }}
              >
                {brandName} Genuine
              </span>
            </div>

            {/* Overlay text & button at bottom */}
            <div className="absolute bottom-0 left-0 right-0 z-20 p-4 space-y-0.5">
              {/* Dark gradient shadow behind text */}
              <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-slate-950/95 via-slate-950/70 to-transparent pointer-events-none z-0" />

              <div className="relative z-10">
                <span className="text-[9px] font-black tracking-widest text-slate-300 uppercase block">
                  {categoryName}
                </span>
                <h3 className="text-sm font-black text-white line-clamp-1 leading-snug">
                  {p.name}
                </h3>

                <div className="flex items-center gap-1.5 text-xs font-bold mt-0.5">
                  <span className="text-base font-black text-white">{formatPrice(p.price)}</span>
                  <span className="text-[10px] text-slate-400 line-through">{formatPrice(p.price * 1.15)}</span>
                </div>

                {/* See More Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsExpanded(true);
                  }}
                  className="w-full py-1.5 pl-4 pr-1 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-bold text-[11px] flex justify-between items-center transition-all border border-white/10 cursor-pointer mt-2"
                >
                  <span className="flex-1 text-center font-extrabold tracking-wider">See more</span>
                  <div className="w-6 h-6 rounded-full bg-white text-slate-900 flex items-center justify-center shrink-0 shadow-md">
                    <ArrowRight className="w-3.5 h-3.5 text-slate-800" />
                  </div>
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          // State B: Details Card View (Mockup Left Side)
          <motion.div
            key="details-view"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col h-full w-full justify-between overflow-hidden bg-white dark:bg-[#0c111c]"
          >
            <div>
              {/* Full-bleed image header — no rounding, card clips it */}
              <div className="relative h-[150px] overflow-hidden shrink-0">
                <img
                  src={allImages[0]}
                  alt={p.name}
                  className="w-full h-full object-cover"
                />
                {/* gradient for badge readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />

                {/* Brand Badge */}
                <span
                  className="absolute top-2 right-2 text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider text-white shadow-sm"
                  style={{ backgroundColor: brandColor }}
                >
                  {brandName}
                </span>
              </div>

              {/* Title & Category */}
              <div className="space-y-0.5 px-4 mt-3">
                <span className="text-[9px] font-black tracking-widest text-slate-450 dark:text-slate-500 uppercase block">
                  {categoryName}
                </span>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white line-clamp-1 leading-tight">
                  {p.name}
                </h3>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed font-semibold px-4">
                {p.shortDescription}
              </p>

              {/* Three-Column Metadata Block */}
              <div className="grid grid-cols-3 gap-2 border-t border-slate-100 dark:border-slate-800/60 pt-3 mt-3 mx-4">
                <div>
                  <span className="text-[11px] sm:text-xs font-black text-slate-800 dark:text-white block leading-none truncate">
                    {formatPrice(p.price)}
                  </span>
                  <span className="text-[8px] font-bold text-slate-400 block mt-1 uppercase">
                    Price
                  </span>
                </div>
                <div>
                  <span className="text-[11px] sm:text-xs font-black text-slate-800 dark:text-white block leading-none truncate">
                    {brandName}
                  </span>
                  <span className="text-[8px] font-bold text-slate-400 block mt-1 uppercase">
                    Brand
                  </span>
                </div>
                <div>
                  <span className="text-[11px] sm:text-xs font-black text-slate-800 dark:text-white block leading-none truncate">
                    {highlights[0]?.split(" ")?.[0] || "1-Yr"} {highlights[0]?.split(" ")?.[1] || "Cover"}
                  </span>
                  <span className="text-[8px] font-bold text-slate-400 block mt-1 uppercase truncate">
                    Warranty
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Actions Row */}
            <div className="flex justify-between items-center px-4 pb-4 pt-2.5 border-t border-slate-100 dark:border-slate-800/60 shrink-0">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsExpanded(false);
                }}
                className="text-xs font-extrabold text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer px-2 py-1 transition-colors"
              >
                Go Back
              </button>

              <Link
                href={`/products/${p.slug}`}
                className="px-4 py-2 rounded-full text-white font-extrabold text-xs shadow-md transition-all cursor-pointer hover:scale-102 active:scale-98 flex items-center justify-center"
                style={{ backgroundColor: brandColor }}
              >
                See details
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function ProductsPage() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const brands = ["HP", "Canon"];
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

  // Load categories on mount
  useEffect(() => {
    const loadFilters = async () => {
      try {
        const catRes = await categoryService.getAllCategories();
        if (catRes.success) {
          setCategories(catRes.data.categories);
        }
      } catch (err) {
        console.error("Failed to load filters", err);
      }
    };
    loadFilters();
  }, []);

  const handleBrandChange = (brandId: string) => {
    setSelectedBrand(brandId);
    setCurrentPage(1);
  };

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    setCurrentPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  // Load products based on query states and page
  useEffect(() => {
    let active = true;
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params: Record<string, unknown> = {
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
      } catch (err) {
        if (active) {
          const errMsg = err && typeof err === "object" && "message" in err
            ? String((err as { message: string }).message)
            : "Failed to load products.";
          setError(errMsg);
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
    return categories;
  };

  const getProductHighlights = (p: IProduct) => {
    const cat = p.category?.name?.toLowerCase() || "";
    if (cat.includes("printer")) {
      return [
        "1-Year Onsite Warranty",
        "High-Yield Ink Tank",
        "Official Service Cover",
      ];
    } else if (cat.includes("laptop")) {
      return [
        "Genuine Windows OS",
        "High-Speed SSD Disk",
        "Surat Quality Checked",
      ];
    } else {
      return [
        "Official Brand Warranty",
        "Genuine Spares Backup",
        "PC Infotech Certified",
      ];
    }
  };

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#070b11] min-h-screen">
      {/* Header */}
      <section
        className="relative py-20 bg-cover bg-center border-b border-slate-200/45 dark:border-slate-900/60 overflow-hidden"
        style={{ backgroundImage: "url('/image/dashboard_banner_bg.png')" }}
      >
        {/* Dark overlay for contrast and readability */}
        <div className="absolute inset-0 bg-slate-950/70 dark:bg-slate-950/85 pointer-events-none" />

        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
        
        {/* Animated floating blurred glowing shapes */}
        <motion.div
          animate={{
            x: [0, 40, -30, 0],
            y: [0, -40, 20, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-brand-blue/10 dark:bg-brand-blue/5 rounded-full filter blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{
            x: [0, -30, 50, 0],
            y: [0, 30, -40, 0],
            scale: [1, 0.9, 1.15, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/3 right-1/4 -translate-y-1/2 w-80 h-80 bg-brand-red/10 dark:bg-brand-red/5 rounded-full filter blur-3xl pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white dark:bg-brand-red/10 dark:text-brand-red mb-4"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Premium Business Hardware</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-tight"
            >
              Hardware Catalog
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 text-base sm:text-lg text-slate-300 dark:text-slate-300 leading-relaxed"
            >
              Browse our curated selection of high-yield LaserJet printers, InkTank systems, and premium business laptops. Certified hardware backing with official service warranties in Surat.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Catalog & Filter Section */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        <div className="flex flex-col gap-8">
          
          {/* Top Filter Bar Control Panel */}
          <div className="glass-panel p-4 md:p-6 rounded-[2rem] border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 space-y-4 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Brand Tabs */}
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-950 p-1 rounded-2xl w-fit">
                <button
                  onClick={() => handleBrandChange("All")}
                  className={`py-2.5 px-5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedBrand === "All"
                      ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-800"
                  }`}
                >
                  All Brands
                </button>
                {brands.map((b) => {
                  const isActive = selectedBrand === b;
                  return (
                    <button
                      key={b}
                      onClick={() => handleBrandChange(b)}
                      className={`py-2.5 px-5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        isActive
                          ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm"
                          : "text-slate-500 dark:text-slate-400 hover:text-slate-800"
                      }`}
                    >
                      {b}
                    </button>
                  );
                })}
              </div>
 
              {/* Search input */}
              <div className="relative w-full md:max-w-xs">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search hardware..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:border-brand-blue dark:focus:border-brand-red focus:ring-1 focus:ring-brand-blue dark:focus:ring-brand-red"
                />
              </div>
            </div>
 
            {/* Category Pills (Horizontal Scroll) */}
            <div className="border-t border-slate-200/40 dark:border-slate-800/40 pt-4">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none flex-nowrap">
                <button
                  onClick={() => handleCategoryChange("All")}
                  className={`py-2 px-4 rounded-full text-xs font-bold shrink-0 transition-all cursor-pointer ${
                    selectedCategory === "All"
                      ? "bg-gradient-to-r from-brand-blue to-brand-red text-white shadow-sm"
                      : "bg-slate-50 dark:bg-slate-950/60 border border-slate-200/40 dark:border-slate-800/40 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/60"
                  }`}
                >
                  All Categories
                </button>
                {getFilteredCategories().map((c) => {
                  const isActive = selectedCategory === c._id;
                  const brandName = c.brand ? c.brand.toLowerCase() : "";
                  const bgClass = brandName === "hp" ? "bg-[#0096D6]" : brandName === "canon" ? "bg-[#E30613]" : "bg-gradient-to-r from-brand-blue to-brand-red";
                  return (
                    <button
                      key={c._id}
                      onClick={() => handleCategoryChange(c._id)}
                      className={`py-2 px-4 rounded-full text-xs font-bold shrink-0 transition-all cursor-pointer ${
                        isActive
                          ? `${bgClass} text-white shadow-sm`
                          : "bg-slate-50 dark:bg-slate-950/60 border border-slate-200/40 dark:border-slate-800/40 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/60"
                      }`}
                    >
                      {c.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Catalog items area */}
          <div className="space-y-6">
            <div className="flex justify-between items-center px-2">
              <span className="text-xs text-slate-400 dark:text-slate-500 font-bold">
                {loading ? "Searching..." : `Showing ${Math.min((currentPage - 1) * limit + 1, totalProducts)} to ${Math.min(currentPage * limit, totalProducts)} of ${totalProducts} items`}
              </span>
            </div>

            {/* Loading & State Render */}
            {loading && products.length === 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="glass-panel p-5 rounded-[24px] bg-white dark:bg-slate-900/50 space-y-4">
                    <div className="aspect-square rounded-2xl bg-slate-200 dark:bg-slate-800" />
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
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <AnimatePresence mode="popLayout">
                    {products.map((p) => (
                      <ProductCard
                        key={p._id}
                        p={p}
                        formatPrice={formatPrice}
                        getProductHighlights={getProductHighlights}
                      />
                    ))}
                  </AnimatePresence>
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-slate-200/40 dark:border-slate-800/40 mt-8">
                    <span className="text-xs font-bold text-slate-400 dark:text-slate-500">
                      Showing {Math.min((currentPage - 1) * limit + 1, totalProducts)} to {Math.min(currentPage * limit, totalProducts)} of {totalProducts} items
                    </span>
                    
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:hover:bg-transparent dark:disabled:hover:bg-transparent transition-all cursor-pointer"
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
                                ? "bg-gradient-to-r from-brand-blue to-brand-red text-white shadow-md scale-105"
                                : "bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-400 dark:hover:border-slate-600 hover:scale-102"
                            }`}
                          >
                            {page}
                          </button>
                        ))}
                      </div>

                      <button
                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:hover:bg-transparent dark:disabled:hover:bg-transparent transition-all cursor-pointer"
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
                <p className="text-slate-550 dark:text-slate-400 font-semibold text-sm">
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
