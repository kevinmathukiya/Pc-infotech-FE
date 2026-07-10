"use client";

import React, { useState, useEffect } from "react";
import { serviceService, IService } from "../lib/api";
import { motion } from "framer-motion";
import { Printer, Laptop, Wrench, RefreshCw, Layers, Radio } from "lucide-react";
import Link from "next/link";

const ICONS = {
  printer: Printer,
  laptop: Laptop,
  wrench: Wrench,
  refresh: RefreshCw,
  layers: Layers,
  radio: Radio,
};

const COLORS = [
  "from-blue-500 to-indigo-500",
  "from-rose-500 to-red-500",
  "from-emerald-500 to-teal-500",
  "from-amber-500 to-orange-500",
  "from-purple-500 to-pink-500",
  "from-cyan-500 to-sky-500",
];

export default function ServicesGrid() {
  const [services, setServices] = useState<IService[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const fetchServices = async () => {
      setLoading(true);
      try {
        const response = await serviceService.getAllServices();
        if (active) {
          if (response.success) {
            setServices(response.data.services || []);
            setError(null);
          } else {
            setError(response.message || "Failed to load services.");
          }
        }
      } catch (err: any) {
        if (active) {
          setError(err.message || "Failed to load services.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchServices();

    return () => {
      active = false;
    };
  }, []);

  const getServiceIcon = (name: string, category: string) => {
    const term = (name + " " + category).toLowerCase();
    if (term.includes("printer") || term.includes("toner") || term.includes("ink")) return ICONS.printer;
    if (term.includes("laptop") || term.includes("pc") || term.includes("computer") || term.includes("screen")) return ICONS.laptop;
    if (term.includes("refill") || term.includes("refilling")) return ICONS.refresh;
    if (term.includes("spare") || term.includes("parts")) return ICONS.wrench;
    if (term.includes("upgrade") || term.includes("ssd") || term.includes("ram")) return ICONS.layers;
    if (term.includes("network") || term.includes("cctv") || term.includes("wifi") || term.includes("amc")) return ICONS.radio;
    return ICONS.wrench;
  };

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

        {/* Loading / Error States */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 animate-pulse">
            {[1, 2, 3].map((n) => (
              <div key={n} className="glass-panel p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/40 space-y-4">
                <div className="flex justify-between">
                  <div className="w-12 h-12 bg-slate-200 dark:bg-slate-800 rounded-2xl" />
                  <div className="w-24 h-6 bg-slate-200 dark:bg-slate-800 rounded" />
                </div>
                <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-2/3" />
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full" />
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6" />
                <div className="flex gap-4 pt-4">
                  <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-xl flex-1" />
                  <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-xl flex-1" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="glass-panel p-8 rounded-3xl border border-red-200 dark:border-red-900/40 bg-red-50/50 dark:bg-red-950/10 text-center max-w-lg mx-auto">
            <h3 className="text-sm font-bold text-red-600 dark:text-red-400">Failed to Load Services</h3>
            <p className="text-xs text-slate-500 mt-2 font-semibold">{error}</p>
          </div>
        ) : (
          /* Services Grid */
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = getServiceIcon(service.name, service.serviceCategory);
              const colorGradient = COLORS[index % COLORS.length];
              return (
                <motion.div
                  key={service._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-panel group p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 hover:border-brand-blue/20 dark:hover:border-brand-red/20 transition-all duration-300 relative flex flex-col justify-between hover:shadow-xl hover:-translate-y-1.5"
                >
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <div className={`p-4 rounded-2xl bg-gradient-to-br ${colorGradient} text-white shadow-md`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-md border border-slate-200/30 dark:border-slate-700/30 uppercase tracking-wide">
                        {service.serviceCategory}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-brand-blue dark:group-hover:text-brand-red transition-colors duration-200">
                      {service.name}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 font-medium line-clamp-3">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="flex gap-3 mt-6 pt-4 border-t border-slate-200/40 dark:border-slate-800/40 w-full">
                    <Link
                      href={`/services/${service.slug}`}
                      className="flex-1 py-2.5 bg-slate-100 hover:bg-brand-blue hover:text-white dark:bg-slate-900/60 dark:hover:bg-brand-red/10 dark:hover:text-brand-red border border-slate-200/50 dark:border-slate-800/80 rounded-xl text-slate-700 dark:text-slate-300 text-xs font-semibold transition-all text-center"
                    >
                      Details
                    </Link>
                    <Link
                      href={`/services/request?service=${service.slug}`}
                      className="flex-1 py-2.5 bg-brand-blue dark:bg-brand-red text-white hover:bg-brand-blue-dark dark:hover:bg-brand-red-dark rounded-xl text-xs font-bold transition-all text-center shadow-md shadow-brand-blue/10 dark:shadow-brand-red/10 cursor-pointer"
                    >
                      Book Now
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
