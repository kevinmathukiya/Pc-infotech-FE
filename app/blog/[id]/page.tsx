"use client";

import React, { use } from "react";
import { BLOG_POSTS } from "../../../data/mockData";
import { ArrowLeft, Calendar, Clock, User, Sparkles, Wrench, ShieldCheck } from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function BlogDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const post = BLOG_POSTS.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-slate-50 dark:bg-[#0b0f17] text-center px-4">
        <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-2">Article Not Found</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          The requested troubleshooting guide does not exist.
        </p>
        <Link
          href="/blog"
          className="px-6 py-3 rounded-xl bg-brand-blue text-white font-bold text-xs"
        >
          Return to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#0b0f17] min-h-screen">
      {/* Top Navigation */}
      <section className="py-6 bg-white dark:bg-[#080c12] border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-brand-blue dark:hover:text-brand-red transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Knowledge Hub</span>
          </Link>
        </div>
      </section>

      {/* Article Panel */}
      <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 w-full flex-1">
        <div className="grid md:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Article Body */}
          <div className="md:col-span-8 space-y-6">
            <div className="space-y-4">
              {/* Category */}
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 dark:text-brand-red text-[10px] font-bold uppercase tracking-wider">
                {post.category}
              </span>
              
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white leading-tight">
                {post.title}
              </h1>

              {/* Author Meta */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400 font-semibold border-b border-slate-200/40 dark:border-slate-800/40 pb-4">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{post.date}</span>
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{post.readTime}</span>
                </span>
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5" />
                  <span>{post.author}</span>
                </span>
              </div>
            </div>

            {/* Main Content Layout */}
            <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-4 whitespace-pre-line font-medium">
              {post.content}
            </div>

            {/* Tags footer */}
            <div className="flex gap-2 pt-6 border-t border-slate-200/40 dark:border-slate-800/40">
              {post.tags.map((tag) => (
                <span key={tag} className="text-[10px] px-2.5 py-1 bg-slate-100 dark:bg-slate-950 border border-slate-200/30 dark:border-slate-800 text-slate-500 rounded-lg font-bold">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Sticky Promo callouts */}
          <div className="md:col-span-4 space-y-6">
            
            {/* Run Diagnostics Promo */}
            <div className="glass-panel p-6 rounded-3xl border border-brand-red/10 bg-brand-red/5 dark:bg-brand-red/10 text-center space-y-4">
              <Wrench className="w-8 h-8 text-brand-red mx-auto" />
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider">Device Glitching?</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Submit symptoms to our interactive Diagnostic Tool for an instant service estimation.
                </p>
              </div>
              <Link
                href="/diagnostic"
                className="w-full py-2.5 rounded-xl bg-brand-red hover:bg-brand-red-dark text-white font-bold text-xs uppercase tracking-wider block text-center shadow-md cursor-pointer"
              >
                Start Diagnostic
              </Link>
            </div>

            {/* Warranty standard guarantee */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/40 space-y-3">
              <div className="flex items-center gap-2 text-slate-800 dark:text-white font-bold">
                <ShieldCheck className="w-4 h-4 text-green-500" />
                <span className="text-xs uppercase tracking-wider">Support Guarantee</span>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                Surat's premier HP & Canon service hub since 2006. Quality diagnostic inspections and 100% genuine replacement components.
              </p>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
