"use client";

import React from "react";
import { motion } from "framer-motion";
import { Wrench, CheckCircle, Award, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

import { getWhatsAppLink } from "@/lib/constants/contact";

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
      imagePath: "/image/canon.jpeg",
    },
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
      imagePath: "/image/hp_laptop.jpg",
    },
  ];

  return (
    <section id="brands" className="py-16 relative overflow-hidden">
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

        <div className="flex flex-col gap-12 max-w-6xl mx-auto">
          {brands.map((brand, idx) => {
            const isCanon = brand.name.includes("Canon");
            return (
              <div
                key={brand.name}
                className="py-6 md:py-8 flex flex-col justify-between"
                style={{ border: "none" }}
              >
                <div className="grid md:grid-cols-12 gap-8 md:gap-20 items-center h-full">
                  {/* Image container */}
                  <motion.div
                    initial={{ opacity: 0, x: isCanon ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                    className={`col-span-12 md:col-span-4 flex items-center justify-center rounded-2xl overflow-hidden bg-white relative h-64 sm:h-80 md:h-[350px] ${
                      isCanon ? "order-1" : "order-1 md:order-2"
                    }`}
                  >
                    <img
                      src={brand.imagePath}
                      alt={brand.name}
                      className="absolute inset-0 w-full h-full object-contain mix-blend-multiply p-6"
                    />
                  </motion.div>

                  {/* Content container */}
                  <motion.div
                    initial={{ opacity: 0, x: isCanon ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                    className={`col-span-12 md:col-span-8 flex flex-col justify-between h-full ${
                      isCanon ? "order-2" : "order-2 md:order-1"
                    }`}
                  >
                    <div>
                      <h3 className="text-2xl md:text-3xl font-extrabold mb-3 text-slate-800 dark:text-white flex items-center gap-2">
                        {brand.name}
                        <Sparkles className={`w-5 h-5 md:w-6 md:h-6 ${brand.textColor}`} />
                      </h3>
                      <p className="text-sm md:text-base text-slate-655 dark:text-slate-400 leading-relaxed mb-6">
                        {brand.desc}
                      </p>

                      <div className="border-t border-slate-200/40 dark:border-slate-800/40 pt-5">
                        <h4 className="text-sm md:text-base font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                          <Wrench className="w-4 h-4 text-slate-400" />
                          Specialized Work Scope:
                        </h4>
                        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                          {brand.specialities.map((spec, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-2.5 text-sm md:text-base text-slate-600 dark:text-slate-400">
                              <CheckCircle className={`w-4 h-4 mt-0.5 shrink-0 ${brand.textColor}`} />
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-200/40 dark:border-slate-800/40 flex gap-4">
                      <a
                        href={`#diagnostic`}
                        className="flex-1 py-3 text-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-sm md:text-base"
                      >
                        Diagnostic Calculator
                      </a>
                      <a
                        href={getWhatsAppLink(`Hi, I want to book a service for my ${brand.name.includes("HP") ? "HP" : "Canon"} device.`)}
                        onClick={handleWhatsAppClick}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-3 text-center rounded-xl text-white font-semibold transition-all text-sm md:text-base shadow-md"
                        style={{ backgroundColor: brand.logoColor }}
                      >
                        Book Service Now
                      </a>
                    </div>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
