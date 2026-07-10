"use client";

import React from "react";
import { motion } from "framer-motion";
import { Wrench, CheckCircle, Award, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BrandBadges() {
  const router = useRouter();

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const isLoggedIn = !!localStorage.getItem("userName");
    if (!isLoggedIn) {
      e.preventDefault();
      sessionStorage.setItem("redirectAfterLogin", window.location.pathname);
      router.push("/auth");
    }
  };

  const brands = [
    {
      name: "HP Service Hub",
      logoColor: "#0096D6",
      accentBg: "rgba(0, 150, 214, 0.05)",
      glowClass: "hover:shadow-[0_10px_30px_-5px_rgba(0,150,214,0.3)]",
      borderColor: "border-sky-500/20",
      textColor: "text-sky-600 dark:text-sky-400",
      desc: "Specialized diagnostics & repair for all HP Personal and Business computing systems and printing setups.",
      specialities: [
        "HP LaserJet, InkTank & SmartTank Printers",
        "HP ProBook, EliteBook & Pavilion Laptops",
        "Motherboard & Logic Board Level Repairs",
        "Fuser & Roller Assembly Replacements",
        "Genuine HP Spares & Consumables",
      ],
      imagePath: "/image/hp_image.webp",
    },
    {
      name: "Canon Expert Care",
      logoColor: "#E30613",
      accentBg: "rgba(227, 6, 19, 0.05)",
      glowClass: "hover:shadow-[0_10px_30px_-5px_rgba(227,6,19,0.3)]",
      borderColor: "border-red-500/20",
      textColor: "text-red-600 dark:text-red-400",
      desc: "Precision engineering repairs and services for Canon photo printers, ink tank devices, and imageRUNNER copiers.",
      specialities: [
        "Canon PIXMA, MAXIFY & G-Series InkTank Printers",
        "imageRUNNER Digital Multifunction Copiers",
        "Printhead Deep Cleaning & Alignment",
        "Error Code Diagnostics & Resets",
        "High-density photo-ink optimization",
      ],
      imagePath: "/image/canon_image.webp",
    },
  ];

  return (
    <section id="brands" className="py-16 relative overflow-hidden bg-slate-100/50 dark:bg-[#080c12]/50">
      {/* Decorative blurred background shapes */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-brand-blue/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-64 h-64 bg-brand-red/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 dark:text-brand-red mb-3"
          >
            <Award className="w-3.5 h-3.5" />
            <span>Authorized Quality Standards</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight"
          >
            HP & Canon Specialization Center
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-slate-600 dark:text-slate-400"
          >
            With over <span className="font-semibold text-brand-red">20 years</span> of expertise in Surat, we provide certified-quality repairs using advanced debugging systems.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {brands.map((brand, idx) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, x: idx === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100, delay: idx * 0.1 }}
              className={`glass-panel p-8 rounded-3xl border ${brand.borderColor} flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1 ${brand.glowClass}`}
              style={{ backgroundColor: brand.accentBg }}
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-slate-800 dark:text-white flex items-center gap-2">
                      {brand.name}
                      <Sparkles className={`w-5 h-5 ${brand.textColor}`} />
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {brand.desc}
                    </p>
                  </div>
                  <div className="shrink-0 flex items-center justify-center p-2 rounded-2xl bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden w-20 h-20">
                    <img
                      src={brand.imagePath}
                      alt={brand.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                <div className="border-t border-slate-200/40 dark:border-slate-800/40 pt-5">
                  <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                    <Wrench className="w-4 h-4 text-slate-400" />
                    Specialized Work Scope:
                  </h4>
                  <ul className="space-y-2.5">
                    {brand.specialities.map((spec, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400">
                        <CheckCircle className={`w-4 h-4 mt-0.5 shrink-0 ${brand.textColor}`} />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-4 flex gap-4">
                <a
                  href={`#diagnostic`}
                  className="flex-1 py-3 text-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-sm"
                >
                  Diagnostic Calculator
                </a>
                <a
                  href={`https://wa.me/9925435034?text=Hi,%20I%20want%20to%20book%20a%20service%20for%20my%20${brand.name.includes("HP") ? "HP" : "Canon"}%20device.`}
                  onClick={handleWhatsAppClick}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 text-center rounded-xl text-white font-semibold transition-all text-sm shadow-md"
                  style={{ backgroundColor: brand.logoColor }}
                >
                  Book Service Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
