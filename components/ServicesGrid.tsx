"use client";

import React from "react";
import { motion } from "framer-motion";
import { Printer, Laptop, Wrench, RefreshCw, Layers, Radio } from "lucide-react";
import Link from "next/link";

const SERVICES = [
  {
    id: "hp-canon-printer",
    title: "HP & Canon Printer Servicing",
    desc: "Specialized repair and servicing for HP LaserJet, SmartTank, and Canon PIXMA/MAXIFY print setups. Formatter repairs, fusers, and printhead deep cleaning.",
    icon: Printer,
    color: "from-blue-500 to-indigo-500",
    badge: "Certified Specialists",
  },
  {
    id: "hp-laptop-pc",
    title: "HP Laptop & PC Repairs",
    desc: "Expert repairs for HP Pavilion, ProBook, and EliteBook computers. Motherboard-level chip repairs, replacement keyboards, screens, and cooling systems.",
    icon: Laptop,
    color: "from-rose-500 to-red-500",
    badge: "Same-Day Diagnostic",
  },
  {
    id: "spare-parts-supply",
    title: "Original Spare Parts Supply",
    desc: "Direct supplier of genuine HP & Canon printer parts (fuser assembly, rollers, formatters) and original laptop batteries/adapters with warranty.",
    icon: Wrench,
    color: "from-emerald-500 to-teal-500",
    badge: "100% Genuine Parts",
  },
  {
    id: "toner-refill-ink",
    title: "Toner Refilling & Inks",
    desc: "High-grade refilling for HP LaserJet toner cartridges and official Canon PIXMA GI-790 / GI-71 ink bottle refills for crisp, clean documents.",
    icon: RefreshCw,
    color: "from-amber-500 to-orange-500",
    badge: "Premium Refills",
  },
  {
    id: "laptop-upgrades",
    title: "Laptop Hardware Upgrades",
    desc: "Upgrade slow HP laptops with high-speed SSDs and dual-channel RAM modules. Boot-up times cut down to seconds. Thermal paste replacement included.",
    icon: Layers,
    color: "from-purple-500 to-pink-500",
    badge: "Instant Boot Speedup",
  },
  {
    id: "office-network-amc",
    title: "Office Network AMC",
    desc: "Annual Maintenance Contracts (AMC) for corporate HP & Canon fleets. Scheduled servicing, network scanner setups, and backup systems in Surat.",
    icon: Radio,
    color: "from-cyan-500 to-sky-500",
    badge: "Corporate AMC",
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="py-20 bg-white dark:bg-[#080c12] relative">
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-blue/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-red/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Premium HP & Canon Servicing
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Professional hardware servicing, printer repair, and IT support services engineered to keep your systems running at optimal speeds.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-panel group p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 hover:border-brand-blue/20 dark:hover:border-brand-red/20 transition-all duration-300 relative flex flex-col justify-between hover:shadow-xl hover:-translate-y-1.5"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${service.color} text-white shadow-md`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-md border border-slate-200/30 dark:border-slate-700/30">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-brand-blue dark:group-hover:text-brand-red transition-colors duration-200">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                    {service.desc}
                  </p>
                </div>

                <div className="flex gap-3 mt-6 pt-4 border-t border-slate-200/40 dark:border-slate-800/40 w-full">
                  <Link
                    href={`/services/${service.id}`}
                    className="flex-1 py-2.5 bg-slate-100 hover:bg-brand-blue hover:text-white dark:bg-slate-900/60 dark:hover:bg-brand-red/10 dark:hover:text-brand-red border border-slate-200/50 dark:border-slate-800/80 rounded-xl text-slate-700 dark:text-slate-300 text-xs font-semibold transition-all text-center"
                  >
                    Details
                  </Link>
                  <Link
                    href={`/services/request?service=${service.id}`}
                    className="flex-1 py-2.5 bg-brand-blue dark:bg-brand-red text-white hover:bg-brand-blue-dark dark:hover:bg-brand-red-dark rounded-xl text-xs font-bold transition-all text-center shadow-md shadow-brand-blue/10 dark:shadow-brand-red/10 cursor-pointer"
                  >
                    Book Now
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
