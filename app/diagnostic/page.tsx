"use client";

import React, { useState } from "react";
import DiagnosticWizard from "../../components/DiagnosticWizard";
import { Sparkles, HelpCircle, ChevronDown, ChevronUp, ShieldCheck, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { CONTACT_INFO } from "@/lib/constants/contact";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "How do I clear a paper jam on an HP LaserJet printer?",
    answer: "Turn off the printer first. Open the toner access door, remove the print cartridge, and gently pull the jammed paper straight out (do not yank it at an angle to avoid tearing). Check if there are any tiny torn bits of paper left inside. Reinstall the cartridge and try again. If it jams repeatedly, the pickup roller or separation pad likely needs replacement.",
  },
  {
    question: "Why are some colors missing on my Canon PIXMA/G-Series printout?",
    answer: "Faded prints or missing color lines are usually caused by air bubbles in the ink tubing or dried ink clogging the printhead nozzle. Run a 'Nozzle Check' from your computer's print utility to identify the failing color. Try running 1-2 standard 'Cleaning' cycles. If that doesn't solve it, a deep printhead flush or manual tubing priming is required.",
  },
  {
    question: "My laptop takes minutes to boot up and load apps. Can it be repaired?",
    answer: "Yes, this is almost always caused by a failing or slow mechanical Hard Disk Drive (HDD). Upgrading your laptop to a high-speed Solid State Drive (SSD) and expanding the RAM to 8GB or 16GB will give it an immediate 5x speed boost, making it feel brand new. We perform these upgrades in 2 hours with data migration.",
  },
  {
    question: "What should I do if my CCTV cameras show 'No Display' or 'Offline' on mobile?",
    answer: "First, check the central DVR/NVR power adaptor—power supply units are the most common source of failure due to voltage fluctuations in Surat. Next, verify if your internet router is online and the ethernet cable linking the DVR is secure. If only one camera is offline, check its specific power joint or coax cable.",
  },
];

export default function DiagnosticPage() {
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQIndex(openFAQIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#0b0f17] min-h-screen">
      {/* Visual Header */}
      <section className="relative py-14 bg-white dark:bg-[#080c12] border-b border-slate-200/50 dark:border-slate-800/50 overflow-hidden">
        {/* Background glow highlights */}
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-64 h-64 bg-brand-blue/5 rounded-full filter blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-red/10 text-brand-red mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Estimator Portal</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Diagnostic & Troubleshooting Center
          </h1>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            Solve printer glitches, desktop lockups, and security system failures. Use our interactive wizard below to identify symptoms, estimate turnaround times, and coordinate with our engineers.
          </p>
        </div>
      </section>

      {/* The Diagnostic Wizard (Renders full questionnaire) */}
      <div className="py-6">
        <DiagnosticWizard />
      </div>

      {/* Physical Store diagnostic offer banner */}
      <section className="pb-16 px-4 max-w-4xl mx-auto w-full">
        <div className="glass-panel p-8 rounded-3xl border border-brand-blue/15 bg-gradient-to-r from-brand-blue/5 to-brand-red/5 dark:from-brand-blue/10 dark:to-brand-red/10 flex flex-col md:flex-row justify-between items-center gap-6 shadow-md">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center justify-center md:justify-start gap-2">
              <ShieldCheck className="w-5 h-5 text-brand-blue" />
              <span>Need Physical Diagnostic?</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md leading-normal">
              Bring your printer, laptop, or DVR to our store in Adajan, Surat. We offer a **completely free hardware health checkup** if you choose to repair with us.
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
              href={`tel:${CONTACT_INFO.phone}`}
              className="px-5 py-3 text-center rounded-xl bg-brand-red hover:bg-brand-red-dark text-white font-bold text-xs transition-all shadow-md"
            >
              Call support
            </a>
          </div>
        </div>
      </section>

      {/* Accordion FAQ section to fill space and look highly professional */}
      <section className="py-16 bg-white dark:bg-[#080c12] border-t border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center justify-center gap-2">
              <HelpCircle className="w-6 h-6 text-brand-blue" />
              <span>Common Troubleshooting FAQs</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              Read simple, verified solution steps prepared by our technical engineering team for common hardware errors.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = openFAQIndex === index;
              return (
                <div
                  key={index}
                  className="border border-slate-200 dark:border-slate-800/60 rounded-2xl overflow-hidden transition-all bg-slate-50/50 dark:bg-slate-900/20"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full py-4.5 px-6 flex items-center justify-between text-left hover:bg-slate-100/40 dark:hover:bg-slate-800/30 transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200 pr-4">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800/40 bg-white dark:bg-slate-950/40">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
