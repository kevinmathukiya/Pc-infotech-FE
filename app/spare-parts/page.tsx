"use client";

import React, { useState, useEffect } from "react";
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
  ExternalLink,
  RotateCcw,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  ArrowRight
} from "lucide-react";

type CategoryFilter = "all" | "laptop" | "printer" | "camera" | "scanner";

export default function SparePartsPage() {
  const router = useRouter();
  const [spareParts, setSpareParts] = useState<ISparePart[]>([]);
  const [products, setProducts] = useState<IProduct[]>([]);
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
            setProducts(prodRes.data.products || []);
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
      const parentCatSlug = typeof parentProduct === 'object' ? (parentProduct?.category as any)?.slug || '' : '';
      const partCatSlug = part.category?.slug || '';
      return parentCatSlug.includes("laptop") || parentCatSlug.includes("desktop") || partCatSlug.includes("laptop");
    });
    if (hasLaptop) tabs.push("laptop");

    const hasPrinter = activeSparesSummary.some((part) => {
      const parentProduct = part.product;
      const parentCatSlug = typeof parentProduct === 'object' ? (parentProduct?.category as any)?.slug || '' : '';
      const partCatSlug = part.category?.slug || '';
      return parentCatSlug.includes("printer") || partCatSlug.includes("printer");
    });
    if (hasPrinter) tabs.push("printer");

    const hasCamera = activeSparesSummary.some((part) => {
      const parentProduct = part.product;
      const parentCatSlug = typeof parentProduct === 'object' ? (parentProduct?.category as any)?.slug || '' : '';
      const partCatSlug = part.category?.slug || '';
      return parentCatSlug.includes("camera") || parentCatSlug.includes("accessories") || partCatSlug.includes("camera") || partCatSlug.includes("accessories");
    });
    if (hasCamera) tabs.push("camera");

    const hasScanner = activeSparesSummary.some((part) => {
      const parentProduct = part.product;
      const parentCatSlug = typeof parentProduct === 'object' ? (parentProduct?.category as any)?.slug || '' : '';
      const partCatSlug = part.category?.slug || '';
      return parentCatSlug.includes("scanner") || partCatSlug.includes("scanner");
    });
    if (hasScanner) tabs.push("scanner");

    return tabs;
  }, [activeSparesSummary]);

  // Get Category IDs matching selected category tab
  const getCategoryIdsForFilter = (cat: CategoryFilter) => {
    if (cat === "all") return [];
    return categories
      .filter((c) => {
        const slug = c.slug.toLowerCase();
        if (cat === "laptop") return slug.includes("laptop") || slug.includes("desktop");
        if (cat === "printer") return slug.includes("printer");
        if (cat === "camera") return slug.includes("camera") || slug.includes("accessories");
        if (cat === "scanner") return slug.includes("scanner");
        return false;
      })
      .map((c) => c._id);
  };

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedProductModel, search]);

  // Load paginated spare parts from the backend based on query filters and page
  useEffect(() => {
    let active = true;
    const fetchSpareParts = async () => {
      setLoading(true);
      try {
        const params: any = {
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
      } catch (err: any) {
        if (active) {
          setError(err.message || "An error occurred while loading genuine parts.");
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
  }, [selectedCategory, selectedProductModel, search, currentPage, categories]);

  // When category changes, reset the selected product model
  const handleCategoryChange = (cat: CategoryFilter) => {
    setSelectedCategory(cat);
    setSelectedProductModel(null);
  };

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
      const parentCatSlug = typeof parentProduct === 'object' ? (parentProduct?.category as any)?.slug || '' : '';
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

  const getWhatsAppLink = (part: ISparePart) => {
    const parentName = typeof part.product === 'object' && part.product ? part.product.name : "HP/Canon Model";
    const text = `Hello PC Infotech! 👋
I'm interested in purchasing this original spare part:
━━━━━━━━━━━━━━━━━━━━
📦 Part Name: ${part.name}
🔢 Part No (SKU): ${part.sku}
🏷️ Brand: ${part.brand?.name || "HP/Canon"}
💻 For Model: ${parentName}
🔧 Compatibility: ${getCompatibility(part)}
━━━━━━━━━━━━━━━━━━━━
Please let me know the pricing and delivery details. Thank you!`;
    return `https://wa.me/9925435034?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#0b0f17] min-h-screen">
      {/* Hero Header */}
      <section className="relative py-20 bg-white dark:bg-[#080c12] border-b border-slate-200/50 dark:border-slate-800/50 overflow-hidden">
        {/* Decorative background glows */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 bg-brand-blue/5 rounded-full filter blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-64 h-64 bg-brand-red/5 rounded-full filter blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center sm:text-left">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 text-brand-red mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>100% Original HP & Canon Spares</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white"
          >
            Genuine Spare Parts Catalog
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed font-medium"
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
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-brand-blue text-white shadow-md dark:bg-brand-red"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-850 dark:hover:text-slate-200 hover:bg-slate-350/20 dark:hover:bg-slate-800/40"
                }`}
              >
                {cat === "all" ? "All Spares" : cat === "laptop" ? "Laptops" : cat === "printer" ? "Printers" : cat === "camera" ? "Cameras" : "Scanners"}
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
              onChange={(e) => setSearch(e.target.value)}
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
              className="mb-8 p-6 bg-white dark:bg-[#0e1320] rounded-3xl border border-slate-200/60 dark:border-slate-800/80 shadow-sm overflow-hidden"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase font-extrabold text-slate-400 dark:text-slate-500 tracking-wider flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-brand-blue dark:text-brand-red" />
                  Select Product Model:
                </span>
                {selectedProductModel && (
                  <button 
                    onClick={() => setSelectedProductModel(null)}
                    className="text-xs font-bold text-brand-blue dark:text-brand-red hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Clear Model Filter
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => setSelectedProductModel(null)}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer border ${
                    selectedProductModel === null
                      ? "bg-slate-900 border-slate-900 text-white dark:bg-slate-100 dark:border-slate-100 dark:text-slate-900 shadow-sm"
                      : "bg-slate-50 border-slate-200 text-slate-650 hover:border-slate-400 dark:bg-slate-900/60 dark:border-slate-800 dark:text-slate-400 dark:hover:border-slate-700"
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
                      onClick={() => setSelectedProductModel(model)}
                      className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer border flex items-center gap-2 ${
                        selectedProductModel?._id === model._id
                          ? "bg-brand-blue border-brand-blue text-white dark:bg-brand-red dark:border-brand-red shadow-sm"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400 dark:bg-slate-900/60 dark:border-slate-800 dark:text-slate-355 dark:hover:border-slate-700"
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${model.brand?.name?.toLowerCase() === 'hp' ? 'bg-sky-400' : 'bg-red-500'}`} />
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
              className="text-xs font-black text-slate-450 hover:text-slate-850 dark:hover:text-white cursor-pointer px-2 py-1"
            >
              ✕
            </button>
          </motion.div>
        )}

        {/* Loading / Error / Data States */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="glass-panel p-6 rounded-3xl bg-white dark:bg-slate-900/50 space-y-4 animate-pulse">
                <div className="aspect-video rounded-2xl bg-slate-200 dark:bg-slate-800" />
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
                  const Icon = getPartIcon(part.name);
                  const brandName = part.brand?.name || "HP";
                  const parentName = typeof part.product === 'object' && part.product ? part.product.name : "Genuine Model";
                  
                  return (
                    <motion.div
                      key={part._id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                    >
                      <div>
                        {/* Image wrapper */}
                        <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950/80 border border-slate-100 dark:border-slate-800 flex items-center justify-center p-6 mb-4">
                          {part.thumbnail?.url ? (
                            <img
                              src={part.thumbnail.url}
                              alt={part.name}
                              className="max-h-full object-contain transform group-hover:scale-105 transition-transform duration-350"
                            />
                          ) : (
                            <Icon className="w-8 h-8 text-slate-400 dark:text-slate-600" />
                          )}
                          <span
                            className={`absolute top-3 right-3 text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                              brandName.toLowerCase() === "hp"
                                ? "bg-sky-500/10 text-sky-600 dark:text-sky-400"
                                : "bg-red-500/10 text-red-600 dark:text-red-400"
                            }`}
                          >
                            {brandName} Genuine
                          </span>
                        </div>

                        {/* Part Info */}
                        <h3 className="text-base font-extrabold text-slate-800 dark:text-white line-clamp-1 group-hover:text-brand-blue dark:group-hover:text-brand-red transition-colors">
                          {part.name}
                        </h3>
                        <div className="flex flex-col gap-0.5 mt-1">
                          <p className="text-[11px] text-slate-450 dark:text-slate-500 font-bold">
                            Part No (SKU): <span className="font-extrabold text-slate-700 dark:text-slate-350">{part.sku}</span>
                          </p>
                          <p className="text-[11px] text-slate-450 dark:text-slate-500 font-bold">
                            Parent Model: <span className="font-extrabold text-slate-755 dark:text-slate-300">{parentName}</span>
                          </p>
                        </div>
                        
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-3 leading-relaxed font-semibold">
                          {part.shortDescription}
                        </p>

                        {/* Compatibility & Specs */}
                        <div className="mt-4 p-3 bg-slate-50/50 dark:bg-slate-950/60 rounded-xl border border-slate-100 dark:border-slate-800/80">
                          <span className="text-[10px] uppercase font-bold text-slate-450 tracking-wider block mb-1">
                            Compatible Devices:
                          </span>
                          <p className="text-xs font-semibold text-slate-755 dark:text-slate-300">
                            {getCompatibility(part)}
                          </p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="mt-6 pt-4 border-t border-slate-200/40 dark:border-slate-800/40 flex items-center justify-between gap-4">
                        <div className="flex flex-col">
                          <span className="text-[10px] text-slate-450 uppercase font-semibold">Surat Store Status</span>
                          <div className="flex items-center gap-1 mt-0.5 text-xs font-bold text-green-500">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>In Stock</span>
                          </div>
                        </div>
                        
                        <Link
                          href={`/spare-parts/${part.slug}`}
                          className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-950 hover:bg-brand-blue hover:text-white dark:hover:bg-brand-red border border-slate-200/40 dark:border-slate-800 text-xs font-bold transition-all flex items-center gap-1 group-hover:border-transparent cursor-pointer text-slate-700 dark:text-slate-250"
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
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-slate-200/40 dark:border-slate-800/40 mt-12">
                <span className="text-xs font-bold text-slate-450 dark:text-slate-500">
                  Showing {Math.min((currentPage - 1) * limit + 1, totalParts)} to {Math.min(currentPage * limit, totalParts)} of {totalParts} spare parts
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

        {/* Empty State */}
        {filteredParts.length === 0 && !loading && (
          <div className="text-center py-16">
            <p className="text-slate-550 dark:text-slate-400 font-semibold text-sm">
              No matching spare parts found. We stock 5,000+ HP & Canon spares.
            </p>
            <a
              href="https://wa.me/9925435034?text=Hi%20PC%20Infotech,%20I'm%20looking%20for%20an%20unlisted%20HP/Canon%2520spare%20part.%20Please%20guide%20me."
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
