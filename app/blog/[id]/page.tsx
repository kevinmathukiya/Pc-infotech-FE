"use client";

import React, { use, useState, useEffect } from "react";
import { blogService, IBlog } from "../../../lib/api";
import { ArrowLeft, Calendar, Clock, User, ShieldCheck, Sparkles, HelpCircle } from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function BlogDetailPage({ params }: PageProps) {
  const { id } = use(params); // id represents the slug segment in Next.js router
  const [post, setPost] = useState<IBlog | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const fetchPost = async () => {
      setLoading(true);
      try {
        const response = await blogService.getBlogBySlug(id);
        if (active) {
          if (response.success && response.data.blog) {
            setPost(response.data.blog);
            setError(null);
          } else {
            setError(response.message || "Troubleshooting guide not found.");
          }
        }
      } catch (err) {
        if (active) {
          const errMsg = err && typeof err === "object" && "message" in err
            ? String((err as { message: string }).message)
            : "An error occurred while retrieving the article details.";
          setError(errMsg);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchPost();

    return () => {
      active = false;
    };
  }, [id]);

  const getReadTime = (desc: string) => {
    const words = desc ? desc.replace(/<[^>]*>/g, "").split(/\s+/).length : 0;
    const mins = Math.max(1, Math.ceil(words / 200));
    return `${mins} Min Read`;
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

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 dark:bg-[#050811] text-slate-800 dark:text-white">
        <div className="animate-pulse space-y-4 max-w-2xl w-full px-4">
          <div className="h-4 bg-slate-200 dark:bg-white/5 rounded w-1/4" />
          <div className="h-10 bg-slate-200 dark:bg-white/5 rounded w-3/4" />
          <div className="h-4 bg-slate-200 dark:bg-white/5 rounded w-1/2" />
          <div className="space-y-2 pt-6">
            <div className="h-4 bg-slate-200 dark:bg-white/5 rounded w-full" />
            <div className="h-4 bg-slate-200 dark:bg-white/5 rounded w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-slate-50 dark:bg-[#050811] text-slate-800 dark:text-white text-center px-4">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Guide Not Found</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto">
          {error || "The requested troubleshooting guide does not exist or has been deleted."}
        </p>
        <Link
          href="/blog"
          className="px-6 py-3 rounded-full bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-950 font-black text-xs uppercase tracking-wider transition-all"
        >
          Return to Hub
        </Link>
      </div>
    );
  }

  const backgroundImageUrl = post.featuredImage?.url || "";

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#050811] text-slate-800 dark:text-white min-h-screen relative overflow-hidden transition-colors duration-300">
      
      {/* Dynamic Background Image Canvas behind the article */}
      {backgroundImageUrl && (
        <div className="absolute inset-x-0 top-0 h-[50vh] z-0 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center filter blur-[15px] opacity-[0.12] scale-105"
            style={{ backgroundImage: `url('${backgroundImageUrl}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-50/20 via-slate-50/80 to-slate-50 dark:from-[#050811]/10 dark:via-[#050811]/80 dark:to-[#050811] pointer-events-none" />
        </div>
      )}

      {/* Floating Ambient Glow circles */}
      <div className="absolute top-[30vh] right-1/4 w-[400px] h-[400px] rounded-full bg-indigo-500/5 blur-[130px] pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none z-0" />

      {/* Top Navigation */}
      <section className="relative z-10 py-5 border-b border-slate-200/60 dark:border-white/5 bg-white/80 dark:bg-slate-900/5 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 hover:text-brand-blue dark:hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Knowledge Hub</span>
          </Link>
        </div>
      </section>

      {/* Article Panel */}
      <section className="relative z-10 py-12 max-w-5xl mx-auto px-4 sm:px-6 w-full flex-1">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Article Body */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white dark:bg-slate-900/10 backdrop-blur-md border border-slate-200/80 dark:border-white/5 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm dark:shadow-none">
              
              <div className="space-y-4">
                {/* Category tag */}
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-brand-blue/10 dark:bg-white/5 text-brand-blue dark:text-sky-400 border border-brand-blue/20 dark:border-white/10">
                  <Sparkles className="w-3 h-3 text-amber-500 dark:text-amber-400" />
                  <span>{post.tags?.[0] || "Tech Guide"}</span>
                </span>
                
                <h1 className="text-2xl sm:text-3.5xl font-black text-slate-900 dark:text-white leading-tight">
                  {post.title}
                </h1>

                {/* Author Meta details */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100 dark:border-white/5 pb-5">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                    <span>{formatDate(post.publishedDate)}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                    <span>{getReadTime(post.description)}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                    <span>PC Infotech Lab</span>
                  </span>
                </div>
              </div>

              {/* Featured Image inside Article */}
              {post.featuredImage?.url && (
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-100 dark:bg-white border border-slate-200/60 dark:border-white/5">
                  <img
                    src={post.featuredImage.url}
                    alt={post.title}
                    className="w-full h-full object-cover filter contrast-[1.03]"
                  />
                </div>
              )}

              {/* Main Content Layout - Safe HTML Render */}
              <div 
                className="text-slate-700 dark:text-slate-300 leading-relaxed space-y-4 font-semibold text-sm blog-html-content"
                dangerouslySetInnerHTML={{ __html: post.description }}
              />

              {/* Tags footer */}
              <div className="flex flex-wrap gap-2 pt-6 border-t border-slate-100 dark:border-white/5">
                {post.tags?.map((tag) => (
                  <span key={tag} className="text-[9px] font-bold px-3 py-1 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 rounded-lg">
                    #{tag}
                  </span>
                ))}
              </div>

            </div>
          </div>

          {/* Right Column: Sticky Promo callouts */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Troubleshooting FAQs Promo */}
            <div className="relative rounded-3xl border border-slate-200/80 dark:border-white/5 bg-white dark:bg-slate-900/10 backdrop-blur-md p-6 text-center space-y-4 overflow-hidden group hover:border-slate-300 dark:hover:border-white/10 transition-all duration-300 shadow-sm dark:shadow-none">
              <div className="absolute inset-0 bg-gradient-to-b from-rose-500/5 to-transparent pointer-events-none" />
              <HelpCircle className="w-8 h-8 text-rose-500 dark:text-rose-400 mx-auto relative z-10" />
              <div className="relative z-10">
                <h4 className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-widest">Device Glitching?</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed font-semibold">
                  Read our verified solution steps for common printer and laptop hardware errors.
                </p>
              </div>
              <Link
                href="/faqs"
                className="w-full py-3 rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 font-black text-xs uppercase tracking-wider block text-center shadow-md relative z-10 transition-all hover:scale-102 cursor-pointer"
              >
                View FAQs
              </Link>
            </div>

            {/* Warranty standard guarantee */}
            <div className="relative rounded-3xl border border-slate-200/80 dark:border-white/5 bg-white dark:bg-slate-900/10 backdrop-blur-md p-6 space-y-3 overflow-hidden shadow-sm dark:shadow-none">
              <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent pointer-events-none" />
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold relative z-10">
                <ShieldCheck className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
                <span className="text-[10px] font-black uppercase tracking-widest">Support Guarantee</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-semibold relative z-10">
                Surat&apos;s premier HP & Canon service hub since 2006. Quality diagnostic inspections and 100% genuine replacement components.
              </p>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}

