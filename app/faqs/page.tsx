"use client";

import React, { useState, useEffect } from "react";
import { serviceService } from "../../lib/api";
import { Sparkles, HelpCircle, ChevronDown, ChevronUp, Search, ShieldCheck } from "lucide-react";
import Link from "next/link";

interface FAQItem {
  question: string;
  answer: string;
  category: "Printer Care" | "Laptop Care" | "CCTV & Networking" | "General";
}

const STATIC_FAQS: FAQItem[] = [
  {
    question: "How do I clear a paper jam on an HP LaserJet printer?",
    answer: "Turn off the printer first. Open the toner access door, remove the print cartridge, and gently pull the jammed paper straight out (do not yank it at an angle to avoid tearing). Check if there are any tiny torn bits of paper left inside. Reinstall the cartridge and try again. If it jams repeatedly, the pickup roller or separation pad likely needs replacement.",
    category: "Printer Care",
  },
  {
    question: "Why are some colors missing on my Canon PIXMA/G-Series printout?",
    answer: "Faded prints or missing color lines are usually caused by air bubbles in the ink tubing or dried ink clogging the printhead nozzle. Run a 'Nozzle Check' from your computer's print utility to identify the failing color. Try running 1-2 standard 'Cleaning' cycles. If that doesn't solve it, a deep printhead flush or manual tubing priming is required.",
    category: "Printer Care",
  },
  {
    question: "My laptop takes minutes to boot up and load apps. Can it be repaired?",
    answer: "Yes, this is almost always caused by a failing or slow mechanical Hard Disk Drive (HDD). Upgrading your laptop to a high-speed Solid State Drive (SSD) and expanding the RAM to 8GB or 16GB will give it an immediate 5x speed boost, making it feel brand new. We perform these upgrades in 2 hours with data migration.",
    category: "Laptop Care",
  },
  {
    question: "What should I do if my CCTV cameras show 'No Display' or 'Offline' on mobile?",
    answer: "First, check the central DVR/NVR power adaptor—power supply units are the most common source of failure due to voltage fluctuations in Surat. Next, verify if your internet router is online and the ethernet cable linking the DVR is secure. If only one camera is offline, check its specific power joint or coax cable.",
    category: "CCTV & Networking",
  },
  {
    question: "Do you use original components for repairs?",
    answer: "Yes, we stock only original keyboards, batteries, screen panels, fusers, and inks directly sourced from official HP and Canon channels in Surat. All replacements are backed by store/brand warranty.",
    category: "General",
  },
  {
    question: "How long does a typical service diagnostic check take?",
    answer: "Standard diagnostic checks are completed on the same day. Small hardware tasks (battery, screen, keyboard swaps, and toner refills) take 1-3 hours, while chip-level board repairs take 24-48 hours.",
    category: "General",
  },
];

export default function FAQsPage() {
  const [faqs, setFaqs] = useState<FAQItem[]>(STATIC_FAQS);
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Printer Care" | "Laptop Care" | "CCTV & Networking" | "General">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const fetchServiceFaqs = async () => {
      try {
        const response = await serviceService.getAllServices();
        if (active && response.success && response.data.services) {
          const dbExtracted: FAQItem[] = [];
          
          response.data.services.forEach((s) => {
            if (s.faq && s.faq.length > 0) {
              s.faq.forEach((f) => {
                let category: FAQItem["category"] = "General";
                const catStr = (s.serviceCategory || "").toLowerCase();
                if (catStr.includes("printer")) category = "Printer Care";
                else if (catStr.includes("laptop") || catStr.includes("pc")) category = "Laptop Care";
                else if (catStr.includes("network") || catStr.includes("cctv")) category = "CCTV & Networking";

                if (!STATIC_FAQS.some(item => item.question.toLowerCase() === f.question.toLowerCase())) {
                  dbExtracted.push({
                    question: f.question,
                    answer: f.answer,
                    category,
                  });
                }
              });
            }
          });

          if (dbExtracted.length > 0) {
            setFaqs([...STATIC_FAQS, ...dbExtracted]);
          }
        }
      } catch (err) {
        console.error("Failed to load service FAQs", err);
      }
    };

    fetchServiceFaqs();
    return () => {
      active = false;
    };
  }, []);

  const toggleFAQ = (index: number) => {
    setOpenFAQIndex(openFAQIndex === index ? null : index);
  };

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = selectedCategory === "All" || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#0b0f17] min-h-screen">
      {/* Hero Header */}
      <section className="relative py-20 bg-white dark:bg-[#080c12] border-b border-slate-200/50 dark:border-slate-800/50 overflow-hidden">
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-64 h-64 bg-brand-blue/5 rounded-full filter blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 text-brand-red mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Troubleshooting Guide</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Common Troubleshooting FAQs
          </h1>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed font-medium">
            Read simple, verified solution steps prepared by our technical engineering team for common hardware errors. Easily diagnose printer jams, notebook lockups, and CCTV connection glitches.
          </p>
        </div>
      </section>

      {/* Directory Section */}
      <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 w-full flex-1">
        
        {/* Search & Tabs Controls Block */}
        <div className="space-y-6 mb-12">
          {/* Search Input Bar (Centered) */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search troubleshooting guides..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setOpenFAQIndex(null);
              }}
              className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0e1320] text-sm font-semibold text-slate-700 dark:text-slate-200 shadow-sm focus:outline-none focus:border-brand-blue dark:focus:border-brand-red focus:ring-2 focus:ring-brand-blue/10 dark:focus:ring-brand-red/10 transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Swipeable Category tabs (Scrollable, doesn't wrap) */}
          <div className="flex justify-center w-full">
            <div className="flex gap-1.5 p-1 bg-slate-200/50 dark:bg-slate-900/60 rounded-2xl overflow-x-auto max-w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden whitespace-nowrap scroll-smooth">
              {(["All", "Printer Care", "Laptop Care", "CCTV & Networking", "General"] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setOpenFAQIndex(null);
                  }}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer shrink-0 ${
                    selectedCategory === cat
                      ? "bg-brand-blue text-white shadow-md dark:bg-brand-red"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-300/30 dark:hover:bg-slate-800/30"
                  }`}
                >
                  {cat === "All" ? "All FAQs" : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* FAQs Accordions Grid */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, index) => {
            const isOpen = openFAQIndex === index;
            return (
              <div
                key={index}
                className={`border rounded-2xl overflow-hidden transition-all duration-200 bg-white dark:bg-[#0e1320] ${
                  isOpen 
                    ? "border-brand-blue/30 dark:border-brand-red/30 shadow-md" 
                    : "border-slate-200/60 dark:border-slate-800/60 hover:border-slate-300 dark:hover:border-slate-700/80 hover:shadow-sm"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-4.5 px-6 flex items-center justify-between text-left hover:bg-slate-50/30 dark:hover:bg-[#121929] transition-colors cursor-pointer"
                >
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-200 pr-4 flex items-center gap-2">
                    <HelpCircle className={`w-4.5 h-4.5 shrink-0 transition-colors ${isOpen ? "text-brand-blue dark:text-brand-red" : "text-slate-400"}`} />
                    <span>{faq.question}</span>
                  </span>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-[9px] uppercase font-bold text-slate-400 border border-slate-200 dark:border-slate-800 px-2 py-0.5 rounded hidden sm:inline-block">
                      {faq.category}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800/40 bg-slate-50/40 dark:bg-[#090d14]/40 font-medium whitespace-pre-line animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}

          {filteredFaqs.length === 0 && (
            <div className="text-center py-16 text-slate-500 text-xs font-semibold">
              No troubleshooting FAQs found matching your criteria.
            </div>
          )}
        </div>
      </section>

      {/* Book Store diagnostic offer banner */}
      <section className="pb-16 px-4 max-w-4xl mx-auto w-full">
        <div className="glass-panel p-8 rounded-3xl border border-brand-blue/15 bg-gradient-to-r from-brand-blue/5 to-brand-red/5 dark:from-brand-blue/10 dark:to-brand-red/10 flex flex-col md:flex-row justify-between items-center gap-6 shadow-md">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center justify-center md:justify-start gap-2">
              <ShieldCheck className="w-5 h-5 text-brand-blue dark:text-brand-red" />
              <span>Have a Hardware Problem?</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md leading-normal font-semibold">
              Bring your printer, laptop, or DVR setup to our store in Adajan, Surat. We offer a **completely free hardware health checkup** if you choose to repair with us.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
            <Link
              href="/contact"
              className="px-5 py-3 text-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-50 text-xs transition-colors"
            >
              Get Directions
            </Link>
            <a
              href="tel:9925435034"
              className="px-5 py-3 text-center rounded-xl bg-brand-red hover:bg-brand-red-dark text-white font-bold text-xs transition-all shadow-md"
            >
              Call support
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
