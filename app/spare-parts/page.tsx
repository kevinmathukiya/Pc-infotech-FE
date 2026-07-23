"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { productService, sparePartService, categoryService, IProduct, ISparePart, ICategory } from "../../lib/api";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { 
  Sparkles, 
  Search, 
  Layers, 
  Printer, 
  Cpu, 
  Battery, 
  Zap, 
  Droplet, 
  CheckCircle2, 
  Wrench,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ArrowRight
} from "lucide-react";
import { getWhatsAppLink } from "@/lib/constants/contact";

type CategoryFilter = "all" | "laptop" | "printer" | "camera" | "scanner";

// ── SparePartCard — same flip-card design as ProductCard ──────────────────────
function SparePartCard({ part, formatPrice }: { part: ISparePart; formatPrice: (n: number) => string }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const brandName = part.brand || "Brand";
  const isHP = brandName.toLowerCase() === "hp";
  const brandGlow = isHP ? "rgba(0, 150, 214, 0.12)" : "rgba(227, 6, 19, 0.12)";
  const brandColor = isHP ? "#0096D6" : "#E30613";
  const hoverBorder = isHP ? "hover:border-[#0096D6]/45" : "hover:border-[#E30613]/45";
  const categoryName = part.category?.name || "Spare Parts";
  const parentName = typeof part.product === "object" && part.product ? part.product.name : "Genuine Model";

  const allImages: string[] =
    part.images?.length > 0
      ? part.images.map((img) => img.url)
      : [(part.thumbnail as { url: string } | undefined)?.url || "/image/hp_image.webp"];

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
            {/* Full-card crossfade image slideshow */}
            <div className="absolute inset-0 z-0">
              <AnimatePresence mode="sync">
                <motion.img
                  key={allImages[currentImageIndex]}
                  src={allImages[currentImageIndex]}
                  alt={`${part.name} view ${currentImageIndex + 1}`}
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
              <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-slate-950/95 via-slate-950/70 to-transparent pointer-events-none z-0" />
              <div className="relative z-10">
                <span className="text-[9px] font-black tracking-widest text-slate-300 uppercase block">
                  {categoryName}
                </span>
                <h3 className="text-sm font-black text-white line-clamp-1 leading-snug">
                  {part.name}
                </h3>
                <div className="flex items-center gap-1.5 text-xs font-bold mt-0.5">
                  <span className="text-base font-black text-white">{formatPrice(part.price)}</span>
                  <span className="text-[10px] text-slate-400 line-through">{formatPrice(part.price * 1.1)}</span>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); setIsExpanded(true); }}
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
          // State B: Details card
          <motion.div
            key="details-view"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col h-full w-full justify-between overflow-hidden bg-white dark:bg-[#0c111c]"
          >
            <div>
              {/* Full-bleed top image */}
              <div className="relative h-[150px] overflow-hidden shrink-0">
                <img src={allImages[0]} alt={part.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                <span
                  className="absolute top-2 right-2 text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider text-white shadow-sm"
                  style={{ backgroundColor: brandColor }}
                >
                  {brandName}
                </span>
              </div>

              {/* Title & Category */}
              <div className="space-y-0.5 px-4 mt-3">
                <span className="text-[9px] font-black tracking-widest text-slate-500 uppercase block">
                  {categoryName}
                </span>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white line-clamp-1 leading-tight">
                  {part.name}
                </h3>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed font-semibold px-4">
                {part.shortDescription}
              </p>

              {/* Three-Column Metadata */}
              <div className="grid grid-cols-3 gap-2 border-t border-slate-100 dark:border-slate-800/60 pt-3 mt-3 mx-4">
                <div>
                  <span className="text-[11px] font-black text-slate-800 dark:text-white block leading-none truncate">
                    {formatPrice(part.price)}
                  </span>
                  <span className="text-[8px] font-bold text-slate-400 block mt-1 uppercase">Price</span>
                </div>
                <div>
                  <span className="text-[11px] font-black text-slate-800 dark:text-white block leading-none truncate">
                    {brandName}
                  </span>
                  <span className="text-[8px] font-bold text-slate-400 block mt-1 uppercase">Brand</span>
                </div>
                <div>
                  <span className="text-[11px] font-black text-slate-800 dark:text-white block leading-none truncate">
                    {part.warranty || "1-Yr"}
                  </span>
                  <span className="text-[8px] font-bold text-slate-400 block mt-1 uppercase">Warranty</span>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex justify-between items-center px-4 pb-4 pt-2.5 border-t border-slate-100 dark:border-slate-800/60 shrink-0">
              <button
                onClick={(e) => { e.stopPropagation(); setIsExpanded(false); }}
                className="text-xs font-extrabold text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer px-2 py-1 transition-colors"
              >
                Go Back
              </button>
              <Link
                href={`/spare-parts/${part.slug}`}
                className="px-4 py-2 rounded-full text-white font-extrabold text-xs shadow-md transition-all cursor-pointer flex items-center justify-center"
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

export default function SparePartsPage() {
  const router = useRouter();
  const [spareParts, setSpareParts] = useState<ISparePart[]>([]);
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [activeSparesSummary, setActiveSparesSummary] = useState<ISparePart[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");
  const [selectedProductModel, setSelectedProductModel] = useState<IProduct | null>(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalParts, setTotalParts] = useState<number>(0);
  const limit = 9;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const isLoggedIn = !!localStorage.getItem("userName");
    if (!isLoggedIn) {
      e.preventDefault();
      sessionStorage.setItem("redirectAfterLogin", window.location.pathname);
      router.push("/auth");
    }
  };

  // Load filters (categories & products) and a complete list summary of spare parts on mount
  useEffect(() => {
    let active = true;
    const loadFilters = async () => {
      try {
        const [catRes, prodRes, summaryRes] = await Promise.all([
          categoryService.getAllCategories(),
          productService.getAllProducts({ limit: 100 }),
          sparePartService.getAllSpareParts({ limit: 500, fields: "product,category" })
        ]);
        if (active) {
          if (catRes.success) {
            setCategories(catRes.data.categories || []);
          }
          if (prodRes.success) {
            // products loaded but not set to unused state
          }
          if (summaryRes.success) {
            setActiveSparesSummary(summaryRes.data.spareParts || []);
          }
        }
      } catch (err) {
        console.error("Failed to load catalog filters", err);
      }
    };
    loadFilters();
    return () => {
      active = false;
    };
  }, []);

  // Compute active category tabs dynamically based on which groups contain active spare parts
  const activeCategoryTabs = React.useMemo(() => {
    if (activeSparesSummary.length === 0) {
      return ["all", "laptop", "printer", "camera", "scanner"] as CategoryFilter[];
    }

    const tabs: CategoryFilter[] = ["all"];

    const hasLaptop = activeSparesSummary.some((part) => {
      const parentProduct = part.product;
      const parentCatSlug = typeof parentProduct === 'object' && parentProduct ? (parentProduct?.category as ICategory)?.slug || '' : '';
      const partCatSlug = part.category?.slug || '';
      return parentCatSlug.includes("laptop") || parentCatSlug.includes("desktop") || partCatSlug.includes("laptop");
    });
    if (hasLaptop) tabs.push("laptop");

    const hasPrinter = activeSparesSummary.some((part) => {
      const parentProduct = part.product;
      const parentCatSlug = typeof parentProduct === 'object' && parentProduct ? (parentProduct?.category as ICategory)?.slug || '' : '';
      const partCatSlug = part.category?.slug || '';
      return parentCatSlug.includes("printer") || partCatSlug.includes("printer");
    });
    if (hasPrinter) tabs.push("printer");

    const hasCamera = activeSparesSummary.some((part) => {
      const parentProduct = part.product;
      const parentCatSlug = typeof parentProduct === 'object' && parentProduct ? (parentProduct?.category as ICategory)?.slug || '' : '';
      const partCatSlug = part.category?.slug || '';
      return parentCatSlug.includes("camera") || partCatSlug.includes("camera");
    });
    if (hasCamera) tabs.push("camera");

    const hasScanner = activeSparesSummary.some((part) => {
      const parentProduct = part.product;
      const parentCatSlug = typeof parentProduct === 'object' && parentProduct ? (parentProduct?.category as ICategory)?.slug || '' : '';
      const partCatSlug = part.category?.slug || '';
      return parentCatSlug.includes("scanner") || partCatSlug.includes("scanner");
    });
    if (hasScanner) tabs.push("scanner");

    return tabs;
  }, [activeSparesSummary]);

  // Get Category IDs matching selected category tab
  const getCategoryIdsForFilter = React.useCallback((cat: CategoryFilter) => {
    if (cat === "all") return [];
    return categories
      .filter((c) => {
        const slug = c.slug.toLowerCase();
        if (cat === "laptop") return slug.includes("laptop") || slug.includes("desktop");
        if (cat === "printer") {
          return (
            slug.includes("printer") ||
            slug.includes("ink") ||
            slug.includes("toner") ||
            slug.includes("cartridge") ||
            slug.includes("accessories")
          );
        }
        if (cat === "camera") return slug.includes("camera");
        if (cat === "scanner") return slug.includes("scanner");
        return false;
      })
      .map((c) => c._id);
  }, [categories]);

  // Handlers for state changes replacing effects
  const handleCategoryChange = (cat: CategoryFilter) => {
    setSelectedCategory(cat);
    setSelectedProductModel(null);
    setCurrentPage(1);
  };

  const handleProductModelChange = (model: IProduct | null) => {
    setSelectedProductModel(model);
    setCurrentPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearch(val);
    setCurrentPage(1);
  };

  // Load paginated spare parts from the backend based on query filters and page
  useEffect(() => {
    let active = true;
    const fetchSpareParts = async () => {
      setLoading(true);
      try {
        const params: Record<string, unknown> = {
          page: currentPage,
          limit: limit,
        };

        if (selectedCategory !== "all") {
          const categoryIds = getCategoryIdsForFilter(selectedCategory);
          if (categoryIds.length > 0) {
            params["category[in]"] = categoryIds;
          }
        }

        if (selectedProductModel) {
          params.product = selectedProductModel._id;
        }

        if (search) {
          params.search = search;
        }

        const response = await sparePartService.getAllSpareParts(params);
        if (active) {
          if (response.success) {
            setSpareParts(response.data.spareParts || []);
            setTotalParts(response.data.total || 0);
            setTotalPages(Math.ceil((response.data.total || 0) / limit));
            setError(null);
          } else {
            setError(response.message || "Failed to load genuine parts.");
          }
        }
      } catch (err) {
        if (active) {
          const errMsg = err && typeof err === "object" && "message" in err
            ? String((err as { message: string }).message)
            : "An error occurred while loading genuine parts.";
          setError(errMsg);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    // If categories are still loading, wait before fetching
    const timer = setTimeout(() => {
      fetchSpareParts();
    }, 300);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [selectedCategory, selectedProductModel, search, currentPage, categories, getCategoryIdsForFilter]);

  // When category changes, reset the selected product model
  // handleCategoryChange is used in tab selection buttons directly

  const getCompatibility = (part: ISparePart) => {
    if (part.compatibleModels) return part.compatibleModels;
    if (part.modelNumber) return part.modelNumber;
    
    // Fallback to parent product modelNumber
    const parent = part.product;
    return typeof parent === 'object' && parent ? parent.modelNumber : "Compatible with original models";
  };

  const getPartIcon = (name: string) => {
    const term = name.toLowerCase();
    if (term.includes("keyboard")) return Cpu;
    if (term.includes("battery")) return Battery;
    if (term.includes("charger") || term.includes("adapter")) return Zap;
    if (term.includes("toner") || term.includes("ink") || term.includes("bottle")) return Droplet;
    if (term.includes("fuser") || term.includes("roller")) return Printer;
    return Wrench;
  };

  const getCategorySingularName = (cat: CategoryFilter) => {
    if (cat === "laptop") return "Laptop";
    if (cat === "printer") return "Printer";
    if (cat === "camera") return "Camera";
    if (cat === "scanner") return "Scanner";
    return "";
  };

  // Filter product models that actually have spare parts in the selected category
  const filteredModels = React.useMemo(() => {
    const matchingParts = activeSparesSummary.filter((part) => {
      const parentProduct = part.product;
      const parentCatSlug = typeof parentProduct === 'object' && parentProduct ? (parentProduct?.category as ICategory)?.slug || '' : '';
      const partCatSlug = part.category?.slug || '';

      const isLaptop = parentCatSlug.includes("laptop") || parentCatSlug.includes("desktop") || partCatSlug.includes("laptop");
      const isPrinter = parentCatSlug.includes("printer") || partCatSlug.includes("printer");
      const isCamera = parentCatSlug.includes("camera") || parentCatSlug.includes("accessories") || partCatSlug.includes("camera") || partCatSlug.includes("accessories");
      const isScanner = parentCatSlug.includes("scanner") || partCatSlug.includes("scanner");

      if (selectedCategory === "laptop") return isLaptop;
      if (selectedCategory === "printer") return isPrinter;
      if (selectedCategory === "camera") return isCamera;
      if (selectedCategory === "scanner") return isScanner;
      return false;
    });

    const uniqueProductsMap = new Map<string, IProduct>();
    matchingParts.forEach((part) => {
      if (part.product && typeof part.product === 'object' && part.product._id) {
        uniqueProductsMap.set(part.product._id, part.product);
      }
    });
    return Array.from(uniqueProductsMap.values());
  }, [activeSparesSummary, selectedCategory]);

  // Spare parts are filtered and paginated backend-side
  const filteredParts = spareParts;

  // getWhatsAppLink is not used in this view

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#070b11] min-h-screen">
      {/* Hero Header */}
      <section className="relative py-20 border-b border-slate-200/45 dark:border-slate-900/60 overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/video/12ed994ac5c2d982bac658274625cc76_720w.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Dark overlay for contrast and readability */}
        <div className="absolute inset-0 bg-slate-950/70 dark:bg-slate-950/85 pointer-events-none z-10" />

        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none z-10" />
        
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
          className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-brand-blue/10 dark:bg-brand-blue/5 rounded-full filter blur-3xl pointer-events-none z-10"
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
          className="absolute top-1/3 right-1/4 -translate-y-1/2 w-80 h-80 bg-brand-red/10 dark:bg-brand-red/5 rounded-full filter blur-3xl pointer-events-none z-10"
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center sm:text-left">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white dark:bg-brand-red/10 dark:text-brand-red mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>100% Original HP & Canon Spares</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-tight"
          >
            Genuine Spare Parts Catalog
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-200 dark:text-slate-200 max-w-3xl leading-relaxed font-medium"
          >
            Find original replacement parts tailored specifically for your HP & Canon printers, laptops, scanners, and CCTV devices. Select your category and model below to view compatible products.
          </motion.p>
        </div>
      </section>

      {/* Catalog Section */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-grow">
        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8 pb-6 border-b border-slate-200/40 dark:border-slate-800/40">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 p-1.5 bg-slate-200/60 dark:bg-slate-900/60 rounded-2xl w-full md:w-auto">
            {activeCategoryTabs.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer relative overflow-hidden ${
                  selectedCategory === cat
                    ? "text-white"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <span className="relative z-10">
                  {cat === "all" ? "All Spares" : cat === "laptop" ? "Laptops" : cat === "printer" ? "Printers" : cat === "camera" ? "Cameras" : "Scanners"}
                </span>
                {selectedCategory === cat && (
                  <motion.span
                    layoutId="activeSpareCategory"
                    className="absolute inset-0 bg-gradient-to-r from-brand-blue to-brand-red z-0 shadow-sm"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by part name, model, SKU..."
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:border-brand-blue dark:focus:border-brand-red focus:ring-1 focus:ring-brand-blue dark:focus:ring-brand-red"
            />
          </div>
        </div>

        {/* Cascading Filter: Product Models */}
        <AnimatePresence mode="wait">
          {selectedCategory !== "all" && !loading && !error && (
            <motion.div 
              key={selectedCategory}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-8 p-6 bg-white dark:bg-slate-900/50 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-sm overflow-hidden"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase font-extrabold text-slate-400 dark:text-slate-500 tracking-wider flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-brand-blue dark:text-brand-red" />
                  Select Product Model:
                </span>
                {selectedProductModel && (
                  <button 
                    onClick={() => handleProductModelChange(null)}
                    className="text-xs font-bold text-brand-blue dark:text-brand-red hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Clear Model Filter
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => handleProductModelChange(null)}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer border ${
                    selectedProductModel === null
                      ? "bg-slate-900 border-slate-900 text-white dark:bg-slate-100 dark:border-slate-100 dark:text-slate-900 shadow-sm"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-400 dark:bg-slate-950/60 dark:border-slate-800 dark:text-slate-400 dark:hover:border-slate-700"
                  }`}
                >
                  All {getCategorySingularName(selectedCategory)} Models
                </button>
                {filteredModels.length === 0 ? (
                  <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold py-2">
                    No models found in this category.
                  </p>
                ) : (
                  filteredModels.map((model) => (
                    <button
                      key={model._id}
                      onClick={() => handleProductModelChange(model)}
                      className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer border flex items-center gap-2 ${
                        selectedProductModel?._id === model._id
                          ? "bg-brand-blue border-brand-blue text-white dark:bg-brand-red dark:border-brand-red shadow-sm"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400 dark:bg-slate-950/60 dark:border-slate-800 dark:text-slate-300 dark:hover:border-slate-700"
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${model.brand?.toLowerCase() === 'hp' ? 'bg-sky-400' : 'bg-red-500'}`} />
                      {model.name}
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Selected Model Highlight Banner */}
        {selectedProductModel && (
          <motion.div 
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 rounded-2xl bg-brand-blue/5 border border-brand-blue/15 dark:bg-brand-red/5 dark:border-brand-red/15 flex items-center justify-between"
          >
            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Showing replacement spares for model: <span className="text-brand-blue dark:text-brand-red font-black">{selectedProductModel.name}</span> ({selectedProductModel.modelNumber})
            </p>
            <button
              onClick={() => setSelectedProductModel(null)}
              className="text-xs font-black text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer px-2 py-1"
            >
              ✕
            </button>
          </motion.div>
        )}

        {/* Loading / Error / Data States */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="glass-panel p-5 rounded-[24px] bg-white dark:bg-slate-900/50 space-y-4 animate-pulse">
                <div className="aspect-square rounded-2xl bg-slate-200 dark:bg-slate-800" />
                <div className="flex justify-between mt-4">
                  <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-2/3" />
                  <div className="w-16 h-5 bg-slate-200 dark:bg-slate-800 rounded" />
                </div>
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full" />
                <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-xl w-full mt-4" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="glass-panel p-8 rounded-3xl border border-red-200 dark:border-red-900/40 bg-red-50/50 dark:bg-red-950/10 text-center max-w-lg mx-auto">
            <h3 className="text-sm font-bold text-red-600 dark:text-red-400">Failed to Load Spare Parts</h3>
            <p className="text-xs text-slate-500 mt-2 font-semibold">{error}</p>
          </div>
        ) : (
          <>
            {/* Spare Parts Cards Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredParts.map((part) => {
                  return (
                    <SparePartCard
                      key={part._id}
                      part={part}
                      formatPrice={formatPrice}
                    />
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-slate-200/40 dark:border-slate-800/40 mt-12">
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500">
                  Showing {Math.min((currentPage - 1) * limit + 1, totalParts)} to {Math.min(currentPage * limit, totalParts)} of {totalParts} spare parts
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

        {/* Empty State */}
        {filteredParts.length === 0 && !loading && (
          <div className="text-center py-16">
            <p className="text-slate-550 dark:text-slate-400 font-semibold text-sm">
              No matching spare parts found. We stock 5,000+ HP & Canon spares.
            </p>
            <a
              href={getWhatsAppLink("Hi PC Infotech, I'm looking for an unlisted HP/Canon spare part. Please guide me.")}
              onClick={handleWhatsAppClick}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-xs font-bold text-brand-blue dark:text-brand-red hover:underline"
            >
              Ask our Engineer on WhatsApp
            </a>
          </div>
        )}
      </section>
    </div>
  );
}
