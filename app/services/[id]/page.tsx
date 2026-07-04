"use client";

import React, { use } from "react";
import { SERVICES_DETAILS } from "../../../data/mockData";
import { ArrowLeft, Clock, Wrench, FileText, Star, ShieldCheck, CheckCircle2 } from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ServiceDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const service = SERVICES_DETAILS.find((s) => s.id === id);

  if (!service) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-slate-50 dark:bg-[#0b0f17] text-center px-4">
        <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-2">Service Route Not Found</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          The requested technical repair page does not exist.
        </p>
        <Link
          href="/services"
          className="px-6 py-3 rounded-xl bg-brand-blue text-white font-bold text-xs"
        >
          Return to Services
        </Link>
      </div>
    );
  }

  const getWhatsAppLink = () => {
    const text = `Hello PC Infotech! 👋
I would like to enquire about this service booking:
━━━━━━━━━━━━━━━━━━━━
🔧 Service: ${service.title}
💰 Price Guideline: ${service.pricing}
━━━━━━━━━━━━━━━━━━━━
Please let me know the slot details. Thanks!`;
    return `https://wa.me/9925435034?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#0b0f17] min-h-screen">
      {/* Top Navigation */}
      <section className="py-6 bg-white dark:bg-[#080c12] border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-brand-blue dark:hover:text-brand-red transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Services</span>
          </Link>
        </div>
      </section>

      {/* Main Panel */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Fast Metrics & Booking CTAs */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass-panel p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 space-y-6 shadow-md">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Service Specifications</span>
              
              {/* Turnaround Time */}
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 bg-brand-blue/10 dark:bg-brand-red/10 text-brand-blue dark:text-brand-red rounded-xl">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-bold block">Avg. Turnaround</span>
                  <span className="text-base font-black text-slate-800 dark:text-white mt-0.5 block">{service.turnaround}</span>
                </div>
              </div>

              {/* Estimate Cost */}
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 bg-brand-blue/10 dark:bg-brand-red/10 text-brand-blue dark:text-brand-red rounded-xl">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-bold block">Pricing Guideline</span>
                  <span className="text-base font-black text-slate-800 dark:text-white mt-0.5 block">{service.pricing}</span>
                </div>
              </div>

              {/* Genuine Spares Badging */}
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 bg-brand-blue/10 dark:bg-brand-red/10 text-brand-blue dark:text-brand-red rounded-xl">
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-bold block">Component Sourcing</span>
                  <span className="text-base font-black text-slate-800 dark:text-white mt-0.5 block">100% Genuine Only</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/40 dark:border-slate-800/40 flex flex-col gap-3">
                <Link
                  href={`/services/request?service=${service.id}`}
                  className="w-full py-3.5 rounded-xl bg-brand-blue dark:bg-brand-red hover:bg-brand-blue-dark dark:hover:bg-brand-red-dark text-white font-bold text-xs uppercase tracking-wider text-center block shadow-md cursor-pointer"
                >
                  Schedule Service Request
                </Link>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-xl border border-green-500/30 bg-green-500/5 hover:bg-green-500 hover:text-white text-green-600 dark:text-green-400 dark:hover:text-white font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>Inquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: In-depth servicing guidelines and reviews */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Header info */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-brand-red uppercase tracking-widest block">
                {service.badge}
              </span>
              <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                {service.title}
              </h1>
              <p className="text-base text-slate-600 dark:text-slate-400 pt-2 leading-relaxed">
                {service.fullDesc}
              </p>
            </div>

            <hr className="border-slate-200/50 dark:border-slate-800/50" />

            {/* Standard Service Checklist Stepper */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-300 uppercase tracking-wider">
                Our Procedural Quality Workflow
              </h3>
              <div className="space-y-3">
                {service.steps.map((step, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-4 bg-white dark:bg-slate-900/30 rounded-2xl border border-slate-200/40 dark:border-slate-800/50 flex gap-4 items-center"
                  >
                    <span className="flex items-center justify-center w-7 h-7 bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 dark:text-brand-red text-xs font-black rounded-full shrink-0">
                      {sIdx + 1}
                    </span>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Client Reviews */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-300 uppercase tracking-wider">
                Customer Feedbacks
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {service.reviews.map((rev, rIdx) => (
                  <div
                    key={rIdx}
                    className="p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-950/20 flex flex-col justify-between"
                  >
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal italic mb-4">
                      "{rev.text}"
                    </p>
                    <div className="flex justify-between items-center border-t border-slate-100 dark:border-slate-800/60 pt-3">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{rev.author}</span>
                      <div className="flex gap-0.5 items-center text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="text-xs font-bold">{rev.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
