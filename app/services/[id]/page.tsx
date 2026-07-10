"use client";

import React, { use, useState, useEffect } from "react";
import { serviceService, IService } from "../../../lib/api";
import { ArrowLeft, Clock, Wrench, FileText, ShieldCheck, CheckCircle2, HelpCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ServiceDetailPage({ params }: PageProps) {
  const router = useRouter();
  const { id } = use(params); // id is the slug parameter in Next.js router
  const [service, setService] = useState<IService | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const isLoggedIn = !!localStorage.getItem("userName");
    if (!isLoggedIn) {
      e.preventDefault();
      sessionStorage.setItem("redirectAfterLogin", window.location.pathname);
      router.push("/auth");
    }
  };

  useEffect(() => {
    let active = true;
    const fetchService = async () => {
      setLoading(true);
      try {
        const response = await serviceService.getServiceBySlug(id);
        if (active) {
          if (response.success && response.data.service) {
            setService(response.data.service);
            setError(null);
          } else {
            setError(response.message || "Technical service not found.");
          }
        }
      } catch (err: any) {
        if (active) {
          setError(err.message || "An error occurred while loading service details.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchService();

    return () => {
      active = false;
    };
  }, [id]);

  const getWhatsAppLink = () => {
    if (!service) return "#";
    const text = `Hello PC Infotech! 👋
I would like to enquire about this service booking:
━━━━━━━━━━━━━━━━━━━━
🔧 Service: ${service.name}
📂 Category: ${service.serviceCategory}
━━━━━━━━━━━━━━━━━━━━
Please let me know available slots and pricing details. Thanks!`;
    return `https://wa.me/9925435034?text=${encodeURIComponent(text)}`;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-slate-50 dark:bg-[#0b0f17]">
        <div className="animate-pulse space-y-6 max-w-4xl w-full px-4 grid md:grid-cols-12 gap-8">
          <div className="md:col-span-4 h-64 bg-slate-200 dark:bg-slate-800 rounded-3xl" />
          <div className="md:col-span-8 space-y-4 py-4">
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/4" />
            <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
            <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
            <div className="space-y-2 pt-6">
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full" />
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-slate-50 dark:bg-[#0b0f17] text-center px-4">
        <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-2">Service Not Found</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto">
          {error || "The requested technical repair page does not exist."}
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

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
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
                  <span className="text-base font-black text-slate-800 dark:text-white mt-0.5 block">Same-Day / 24 Hours</span>
                </div>
              </div>

              {/* Estimate Cost */}
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 bg-brand-blue/10 dark:bg-brand-red/10 text-brand-blue dark:text-brand-red rounded-xl">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-bold block">Pricing Guideline</span>
                  <span className="text-base font-black text-slate-800 dark:text-white mt-0.5 block">Starts from ₹350</span>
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
                  href={`/services/request?service=${service.slug}`}
                  className="w-full py-3.5 rounded-xl bg-brand-blue dark:bg-brand-red hover:bg-brand-blue-dark dark:hover:bg-brand-red-dark text-white font-bold text-xs uppercase tracking-wider text-center block shadow-md cursor-pointer"
                >
                  Schedule Service Request
                </Link>
                <a
                  href={getWhatsAppLink()}
                  onClick={handleWhatsAppClick}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-xl border border-green-500/30 bg-green-500/5 hover:bg-green-500 hover:text-white text-green-600 dark:text-green-400 dark:hover:text-white font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>Inquire on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Service Benefits Card */}
            {service.benefits && service.benefits.length > 0 && (
              <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/40 space-y-4">
                <div className="flex items-center gap-2 text-slate-800 dark:text-white font-bold">
                  <ShieldCheck className="w-4 h-4 text-green-500" />
                  <span className="text-xs uppercase tracking-wider">Service Benefits</span>
                </div>
                <ul className="space-y-2.5">
                  {service.benefits.map((benefit, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Column: In-depth servicing guidelines and FAQs */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Header info */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-brand-red uppercase tracking-widest block">
                {service.serviceCategory}
              </span>
              <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                {service.name}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 pt-2 leading-relaxed font-medium">
                {service.shortDescription}
              </p>
              {service.fullDescription && (
                <div className="text-sm text-slate-600 dark:text-slate-400 pt-2 leading-relaxed font-semibold">
                  {service.fullDescription}
                </div>
              )}
            </div>

            <hr className="border-slate-200/50 dark:border-slate-800/50" />

            {/* Image banner */}
            {service.image?.url && (
              <div className="relative aspect-video rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-950/80 border border-slate-200/30 dark:border-slate-800/50 p-6 flex items-center justify-center">
                <img
                  src={service.image.url}
                  alt={service.name}
                  className="max-h-64 object-contain"
                />
              </div>
            )}

            {/* Procedural Features */}
            {service.features && service.features.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-300 uppercase tracking-wider">
                  Our Procedural Quality Workflow
                </h3>
                <div className="space-y-3">
                  {service.features.map((feature, fIdx) => (
                    <div
                      key={fIdx}
                      className="p-4 bg-white dark:bg-slate-900/30 rounded-2xl border border-slate-200/40 dark:border-slate-800/50 flex gap-4 items-center animate-fade-in"
                    >
                      <span className="flex items-center justify-center w-7 h-7 bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 dark:text-brand-red text-xs font-black rounded-full shrink-0">
                        {fIdx + 1}
                      </span>
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Frequently Asked Questions */}
            {service.faq && service.faq.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-300 uppercase tracking-wider">
                  Frequently Asked Questions
                </h3>
                <div className="space-y-3">
                  {service.faq.map((item, idx) => (
                    <div 
                      key={idx}
                      className="border border-slate-200 dark:border-slate-800/80 rounded-2xl overflow-hidden bg-white dark:bg-slate-900/30"
                    >
                      <button
                        onClick={() => toggleFaq(idx)}
                        className="w-full p-4.5 text-left flex justify-between items-center text-xs font-bold text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-900/20 transition-all"
                      >
                        <span>{item.question}</span>
                        <HelpCircle className={`w-4.5 h-4.5 text-brand-blue transition-transform duration-200 ${openFaqIndex === idx ? "rotate-180" : ""}`} />
                      </button>
                      
                      {openFaqIndex === idx && (
                        <div className="p-4.5 bg-slate-50/50 dark:bg-slate-950/20 border-t border-slate-200 dark:border-slate-800/60 text-xs text-slate-600 dark:text-slate-400 font-semibold leading-relaxed">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </section>
    </div>
  );
}
