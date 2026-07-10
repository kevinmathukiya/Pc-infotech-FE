"use client";

import React, { useState, useEffect } from "react";
import { blogService, IBlog } from "../../lib/api";
import { Sparkles, Calendar, Clock, User, ArrowRight, Search } from "lucide-react";
import Link from "next/link";

export default function BlogListPage() {
  const [blogs, setBlogs] = useState<IBlog[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let active = true;
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const response = await blogService.getAllBlogs({ search: searchQuery });
        if (active) {
          if (response.success && response.data) {
            setBlogs(response.data.blogs || []);
            setError(null);
          } else {
            setError(response.message || "Failed to retrieve blog articles.");
          }
        }
      } catch (err: any) {
        if (active) {
          setError(err.message || "An unexpected error occurred while loading blogs.");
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
    return plain.length > 160 ? plain.substring(0, 160) + "..." : plain;
  };

  const getReadTime = (desc: string) => {
    const words = desc ? desc.split(/\s+/).length : 0;
    const mins = Math.max(1, Math.ceil(words / 220));
    return `${mins} Mins Read`;
  };

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return "Recently";
    }
  };

  const featuredPost = blogs[0];
  const regularPosts = blogs.slice(1);

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#0b0f17] min-h-screen">
      {/* Hero Header */}
      <section className="relative py-16 bg-white dark:bg-[#080c12] border-b border-slate-200/50 dark:border-slate-800/50 overflow-hidden">
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-64 h-64 bg-brand-blue/5 rounded-full filter blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 dark:text-brand-red mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Guides & Maintenance Tips</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            PC Infotech Knowledge Hub
          </h1>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            Read troubleshooting walk-throughs, device calibration tips, and speedup guides written directly by our senior hardware engineering crew.
          </p>
        </div>
      </section>

      {/* Loading Skeleton State */}
      {loading && blogs.length === 0 ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 space-y-12">
          {/* Featured Post Skeleton */}
          <div className="animate-pulse glass-panel p-8 rounded-[36px] bg-white dark:bg-slate-900/50 grid md:grid-cols-12 gap-8">
            <div className="md:col-span-5 aspect-video rounded-2xl bg-slate-200 dark:bg-slate-800" />
            <div className="md:col-span-7 space-y-4 py-2">
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/4" />
              <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full" />
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6" />
              <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-xl w-32 pt-2" />
            </div>
          </div>
          {/* Regular Posts Grid Skeleton */}
          <div className="grid sm:grid-cols-2 gap-8 border-t border-slate-200/50 dark:border-slate-800/50 pt-12">
            {[1, 2].map((i) => (
              <div key={i} className="animate-pulse glass-panel p-6 rounded-3xl bg-white dark:bg-slate-900/50 space-y-4">
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3" />
                <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full" />
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6" />
              </div>
            ))}
          </div>
        </div>
      ) : error ? (
        /* Error State */
        <section className="py-16 max-w-xl mx-auto px-4 text-center">
          <div className="glass-panel p-8 rounded-3xl border border-red-200 dark:border-red-900/40 bg-red-50/50 dark:bg-red-950/10">
            <h2 className="text-lg font-bold text-red-600 dark:text-red-400">Failed to Load Content</h2>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
              {error}
            </p>
            <button
              onClick={() => setSearchQuery(searchQuery)}
              className="mt-6 px-5 py-2.5 rounded-xl bg-brand-blue text-white text-xs font-bold"
            >
              Try Again
            </button>
          </div>
        </section>
      ) : (
        /* Data Loaded State */
        <>
          {/* Featured Post Card */}
          {featuredPost && (
            <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">Featured Article</span>
              <div className="glass-panel p-8 rounded-[36px] border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 grid md:grid-cols-12 gap-8 items-center shadow-lg group hover:shadow-xl transition-all duration-300">
                <div className="md:col-span-5 relative aspect-video rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950/80 border border-slate-100 dark:border-slate-800 flex items-center justify-center p-6 shrink-0">
                  <img
                    src={featuredPost.featuredImage?.url || "/image/hp_image.webp"}
                    alt={featuredPost.title}
                    className="max-h-36 object-contain group-hover:scale-103 transition-transform"
                  />
                  <span className="absolute top-4 left-4 text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider bg-brand-blue text-white dark:bg-brand-red">
                    {featuredPost.tags?.[0] || "Tech Guide"}
                  </span>
                </div>
                <div className="md:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400 font-semibold">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{formatDate(featuredPost.publishedDate)}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{getReadTime(featuredPost.description)}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      <span>PC Infotech Crew</span>
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight group-hover:text-brand-blue dark:group-hover:text-brand-red transition-colors">
                    {featuredPost.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                    {getSummary(featuredPost.description)}
                  </p>
                  <div className="pt-2 flex justify-between items-center">
                    <div className="flex gap-2">
                      {featuredPost.tags?.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 bg-slate-100 dark:bg-slate-800/80 text-slate-500 rounded-md font-bold">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/blog/${featuredPost.slug}`}
                      className="px-5 py-2.5 rounded-xl bg-brand-blue dark:bg-brand-red text-white text-xs font-bold transition-all shadow-md flex items-center gap-1 cursor-pointer hover:shadow-lg"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Grid of remaining posts */}
          <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full border-t border-slate-200/50 dark:border-slate-800/50">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-10">
              <h2 className="text-lg font-bold text-slate-800 dark:text-white uppercase tracking-wider">
                All Technical Articles
              </h2>
              
              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search guides..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:border-brand-blue dark:focus:border-brand-red focus:ring-1 focus:ring-brand-blue dark:focus:ring-brand-red"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              {regularPosts.map((post) => (
                <div
                  key={post._id}
                  className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 flex flex-col justify-between hover:shadow-lg transition-all duration-300 group"
                >
                  <div>
                    {/* Meta details */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-slate-400 font-bold mb-4 uppercase tracking-wider">
                      <span className="text-brand-blue dark:text-brand-red">{post.tags?.[0] || "Tech Guide"}</span>
                      <span>•</span>
                      <span>{formatDate(post.publishedDate)}</span>
                      <span>•</span>
                      <span>{getReadTime(post.description)}</span>
                    </div>

                    <h3 className="text-base font-extrabold text-slate-800 dark:text-white leading-snug line-clamp-2 group-hover:text-brand-blue dark:group-hover:text-brand-red transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {getSummary(post.description)}
                    </p>
                  </div>

                  {/* Footer actions */}
                  <div className="mt-6 pt-4 border-t border-slate-200/40 dark:border-slate-800/40 flex justify-between items-center">
                    <div className="flex gap-2">
                      {post.tags?.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-[9px] px-2 py-0.5 bg-slate-50 dark:bg-slate-950 text-slate-400 rounded font-semibold">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-950 hover:bg-brand-blue hover:text-white dark:hover:bg-brand-red border border-slate-200/40 dark:border-slate-800 text-xs font-bold transition-all flex items-center gap-0.5"
                    >
                      <span>Read</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty state */}
            {blogs.length === 0 && !loading && (
              <div className="text-center py-16 text-slate-500 text-xs font-semibold">
                No matching guides or tutorials found.
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
