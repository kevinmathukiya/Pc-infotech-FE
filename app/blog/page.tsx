"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { blogService, IBlog } from "../../lib/api";
import { Sparkles, Calendar, Clock, User, ArrowRight, Search, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORY_PILLS = [
  { name: "All", tag: "" },
  { name: "HP Guides", tag: "HP" },
  { name: "Canon Specs", tag: "Canon" },
  { name: "Maintenance", tag: "Maintenance" },
  { name: "Buying Advice", tag: "Buying Guide" },
];

export default function BlogListPage() {
  const [blogs, setBlogs] = useState<IBlog[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  
  // Track selected featured blog post ID
  const [featuredId, setFeaturedId] = useState<string | null>(null);
  
  // Track bottom slider page
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [cardsPerPage, setCardsPerPage] = useState<number>(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerPage(2);
      } else {
        setCardsPerPage(3);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const topRef = useRef<HTMLDivElement>(null);

  // Fetch blogs with high limit to load database articles
  useEffect(() => {
    let active = true;
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const response = await blogService.getAllBlogs({ 
          limit: 100,
          search: searchQuery 
        });
        if (active) {
          if (response.success && response.data) {
            const data = response.data.blogs || [];
            setBlogs(data);
            if (data.length > 0) {
              setFeaturedId(data[0]._id);
            }
            setError(null);
          } else {
            setError(response.message || "Failed to retrieve blog articles.");
          }
        }
      } catch (err) {
        if (active) {
          const errMsg = err && typeof err === "object" && "message" in err
            ? String((err as { message: string }).message)
            : "An unexpected error occurred while loading blogs.";
          setError(errMsg);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    const timer = setTimeout(() => {
      fetchBlogs();
    }, 400);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [searchQuery]);

  const getSummary = (desc: string) => {
    if (!desc) return "";
    const plain = desc.replace(/<[^>]*>/g, ""); // Strip HTML tags
    return plain.length > 110 ? plain.substring(0, 110) + "..." : plain;
  };

  const getReadTime = (desc: string) => {
    const words = desc ? desc.replace(/<[^>]*>/g, "").split(/\s+/).length : 0;
    const mins = Math.max(1, Math.ceil(words / 200));
    return `${mins} Min Read`;
  };

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return "Recently";
    }
  };

  // Client-side filter based on selected category pill
  const activePill = CATEGORY_PILLS.find((c) => c.name === activeCategory);
  const filteredBlogs = useMemo(() => {
    return blogs.filter((post) => {
      if (!activePill || activePill.name === "All") return true;
      return post.tags?.some((t) => t.toLowerCase() === activePill.tag.toLowerCase());
    });
  }, [blogs, activePill]);

  // Set the default featured post on filter changes
  useEffect(() => {
    if (filteredBlogs.length > 0) {
      const isCurrentFeaturedInFiltered = filteredBlogs.some(b => b._id === featuredId);
      if (!isCurrentFeaturedInFiltered) {
        setFeaturedId(filteredBlogs[0]._id);
      }
    }
    setCurrentPage(1); // Reset page on category changes
  }, [filteredBlogs, featuredId]);

  // Active Featured Post
  const featuredPost = useMemo(() => {
    return filteredBlogs.find(b => b._id === featuredId) || filteredBlogs[0] || null;
  }, [filteredBlogs, featuredId]);

  // Bottom slider posts (all posts excluding the active featured post)
  const sliderBlogs = useMemo(() => {
    if (!featuredPost) return [];
    return filteredBlogs.filter(b => b._id !== featuredPost._id);
  }, [filteredBlogs, featuredPost]);

  // Paginated slider items
  const totalPages = Math.ceil(sliderBlogs.length / cardsPerPage);
  const paginatedSliderBlogs = useMemo(() => {
    const start = (currentPage - 1) * cardsPerPage;
    return sliderBlogs.slice(start, start + cardsPerPage);
  }, [sliderBlogs, currentPage, cardsPerPage]);

  const selectFeaturedBlog = (post: IBlog) => {
    setFeaturedId(post._id);
    topRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  return (
    <div ref={topRef} className="flex flex-col bg-slate-50 dark:bg-[#070b11] text-slate-800 dark:text-slate-100 min-h-screen relative overflow-hidden transition-colors duration-300">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-indigo-500/5 blur-[160px] pointer-events-none z-0" />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-rose-500/5 blur-[150px] pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none z-0" />

      {/* Hero Header */}
      <section className="relative pt-16 pb-8 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-slate-200/80 dark:bg-white/5 border border-slate-350 dark:border-white/10 backdrop-blur-md text-brand-blue dark:text-sky-400 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-brand-blue dark:text-amber-400" />
            <span>Senior Engineers Knowledge Base</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
            PC Infotech Knowledge Hub
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed font-semibold">
            Discover device calibration guides, spare parts maintenance checklists, and hardware optimization tips written directly by our engineers.
          </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
        {loading ? (
          /* Loading State Skeleton */
          <div className="space-y-12 w-full">
            <div className="animate-pulse bg-slate-200/30 dark:bg-slate-900/40 border border-slate-300/40 dark:border-white/5 p-8 rounded-[36px] grid md:grid-cols-12 gap-8">
              <div className="md:col-span-7 aspect-video rounded-2xl bg-slate-300/40 dark:bg-white/5" />
              <div className="md:col-span-5 space-y-4 py-2">
                <div className="h-4 bg-slate-300/40 dark:bg-white/5 rounded w-1/4" />
                <div className="h-8 bg-slate-300/40 dark:bg-white/5 rounded w-3/4" />
                <div className="h-4 bg-slate-300/40 dark:bg-white/5 rounded w-full" />
              </div>
            </div>
          </div>
        ) : error ? (
          /* Error State */
          <div className="max-w-xl mx-auto text-center py-16">
            <div className="bg-rose-500/5 border border-rose-500/20 p-8 rounded-3xl">
              <h2 className="text-lg font-bold text-rose-400">Failed to Load Guides</h2>
              <p className="mt-2 text-xs text-slate-450 dark:text-slate-400 leading-relaxed font-semibold">{error}</p>
              <button
                onClick={() => setSearchQuery(searchQuery)}
                className="mt-6 px-6 py-2.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-black uppercase tracking-wider transition-all"
              >
                Reload Content
              </button>
            </div>
          </div>
        ) : filteredBlogs.length === 0 ? (
          /* Empty State */
          <div className="text-center py-20 text-slate-500 dark:text-slate-400 text-sm font-semibold">
            No technical guides or comparative articles matching the criteria.
          </div>
        ) : (
          /* Data Loaded View */
          <>
            {/* Top Showcase Layout */}
            <div className="grid lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Left Column: Main Featured Card (Image Only) */}
              {featuredPost && (
                <div className="lg:col-span-8 group relative rounded-[32px] overflow-hidden border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/20 backdrop-blur-md aspect-[16/10] flex flex-col justify-end shadow-sm">
                  {/* Swap Animate Image wrapper */}
                  <div className="absolute inset-0 z-0">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={featuredPost._id}
                        src={featuredPost.featuredImage?.url || "/image/hp_image.webp"}
                        alt={featuredPost.title}
                        initial={{ opacity: 0, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                      />
                    </AnimatePresence>
                    {/* Subtle vignette gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent pointer-events-none" />
                  </div>
                  
                  {/* Category tag overlay inside the top-left of the image */}
                  <span className="absolute top-4 left-4 z-20 text-[8px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest bg-slate-950/85 text-sky-400 border border-white/10 shadow-md">
                    {featuredPost.tags?.[0] || "Tech Guide"}
                  </span>
                </div>
              )}

              {/* Right Column: Active Featured Blog Post Text Details */}
              {featuredPost && (
                <div className="lg:col-span-4 flex flex-col justify-between h-full bg-white dark:bg-slate-900/15 border border-slate-200 dark:border-white/5 rounded-[32px] p-6 lg:p-8 backdrop-blur-md relative overflow-hidden shadow-sm">
                  <div className="absolute inset-0 rounded-[32px] bg-gradient-to-tr from-indigo-500/2 to-rose-500/2 pointer-events-none" />
                  
                  <div className="space-y-5 relative z-10">
                    <span className="text-[10px] uppercase font-black text-brand-blue dark:text-sky-400 tracking-widest block">
                      Featured Publication
                    </span>
                    
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
                      {featuredPost.title}
                    </h2>
                    
                    <div className="flex flex-wrap items-center gap-3 text-[10px] text-slate-500 dark:text-slate-450 font-bold uppercase tracking-wider">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                        {formatDate(featuredPost.publishedDate)}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                        {getReadTime(featuredPost.description)}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-semibold">
                      {getSummary(featuredPost.description)}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {featuredPost.tags?.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-[9px] font-bold px-2.5 py-0.5 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 rounded-md">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-200 dark:border-white/5 relative z-10">
                    <Link
                      href={`/blog/${featuredPost.slug}`}
                      className="inline-flex w-full py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 font-black text-xs uppercase tracking-widest justify-center items-center gap-1.5 transition-all cursor-pointer shadow-md hover:scale-102"
                    >
                      <span>Read Full Guide</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )}

            </div>

            {/* Bottom Slider Section: "Founders Corner" */}
            {sliderBlogs.length > 0 && (
              <section className="pt-12 border-t border-slate-200 dark:border-white/5 space-y-8">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[10px] uppercase font-black text-slate-500 dark:text-slate-450 tracking-widest block mb-1">
                      Expert Panel
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                      Founders corner
                    </h2>
                  </div>

                  {/* Arrow navigation for horizontal slider */}
                  <div className="flex gap-2">
                    <button
                      onClick={handlePrevPage}
                      disabled={currentPage === 1}
                      className="w-9 h-9 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-white/10 disabled:opacity-40 disabled:hover:bg-transparent transition-all cursor-pointer shadow-sm"
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="w-4.5 h-4.5" />
                    </button>
                    <button
                      onClick={handleNextPage}
                      disabled={currentPage === totalPages}
                      className="w-9 h-9 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-white/10 disabled:opacity-40 disabled:hover:bg-transparent transition-all cursor-pointer shadow-sm"
                      aria-label="Next page"
                    >
                      <ChevronRight className="w-4.5 h-4.5" />
                    </button>
                  </div>
                </div>

                {/* Paginated Cards Container */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  <AnimatePresence mode="popLayout">
                    {paginatedSliderBlogs.map((post, idx) => {
                      return (
                        <motion.div
                          key={post._id}
                          onClick={() => selectFeaturedBlog(post)}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -15 }}
                          transition={{ duration: 0.35, delay: idx * 0.05 }}
                          whileHover={{
                            y: -6,
                            borderColor: "rgba(27, 73, 101, 0.15)",
                            boxShadow: "0 15px 30px -10px rgba(99, 102, 241, 0.08)",
                          }}
                          className="group relative rounded-3xl border border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900/10 backdrop-blur-md p-5 flex flex-col justify-between h-[400px] cursor-pointer transition-all duration-300 shadow-sm"
                        >
                          <div>
                            {/* Card Image */}
                            <div className="relative w-full h-[170px] rounded-2xl overflow-hidden mb-4 bg-white flex items-center justify-center p-3 border border-slate-100 dark:border-white/5">
                              {post.featuredImage?.url ? (
                                <img
                                  src={post.featuredImage.url}
                                  alt={post.title}
                                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                                />
                              ) : (
                                <div className="w-full h-full bg-slate-100 dark:bg-slate-950" />
                              )}
                              <span className="absolute top-2.5 right-2.5 text-[8px] font-black px-2.5 py-1 bg-slate-950/85 text-white rounded-full border border-white/10 uppercase tracking-widest">
                                {post.tags?.[0] || "Tech Guide"}
                              </span>
                            </div>

                            {/* Card Header & Desc */}
                            <h3 className="text-sm font-black text-slate-800 dark:text-white leading-snug line-clamp-1 group-hover:text-brand-blue dark:group-hover:text-sky-400 transition-colors">
                              {post.title}
                            </h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed font-semibold">
                              {getSummary(post.description)}
                            </p>
                          </div>

                          {/* Card Footer */}
                          <div className="pt-4 border-t border-slate-200 dark:border-white/5 flex justify-between items-center">
                            <div className="flex items-center gap-2 text-[9px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                              <span>{formatDate(post.publishedDate)}</span>
                              <span>•</span>
                              <span>{getReadTime(post.description)}</span>
                            </div>
                            
                            <Link
                              href={`/blog/${post.slug}`}
                              onClick={(e) => e.stopPropagation()}
                              className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-900 dark:bg-white/5 dark:hover:bg-white text-slate-600 hover:text-white dark:text-slate-300 dark:hover:text-slate-950 border border-slate-200 dark:border-white/10 dark:hover:border-white text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-0.5"
                            >
                              <span>Read</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}
