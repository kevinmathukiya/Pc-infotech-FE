"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Briefcase, Mail, ArrowRight, Heart } from "lucide-react";
import { motion } from "framer-motion";
import Logo from "./Logo";

import { usePathname } from "next/navigation";

import { CONTACT_INFO } from "@/lib/constants/contact";

const quickLinks = [
  { label: "Home",          href: "/" },
  { label: "Our Services",  href: "/services" },
  { label: "Spare Parts",   href: "/spare-parts" },
  { label: "FAQs",          href: "/faqs" },
  { label: "Service Locations", href: "/locations" },
  { label: "Customer Feedback", href: "/feedback" },
];

export default function Footer() {
  const pathname = usePathname();
  if (pathname === "/auth" || pathname === "/forgot-password") return null;

  return (
    <footer className="relative bg-slate-100 dark:bg-[#040810] text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-transparent overflow-hidden select-none transition-colors duration-300">
      {/* ambient blobs */}
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-brand-blue/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-brand-red/6 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-12 gap-10 mb-12">

          {/* brand column */}
          <motion.div
            className="md:col-span-4 space-y-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Logo className="h-10 w-auto" textSize="text-2xl text-slate-900 dark:text-white" />
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">
              Professional repair center for HP & Canon printers, laptops & desktops.
              Over 20 years of trusted service in Surat.
            </p>
            {/* social / call strip */}
            <motion.a
              href={`tel:${CONTACT_INFO.phone}`}
              whileHover={{ scale: 1.04 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-brand-blue to-brand-red text-white text-xs font-bold shadow-lg shadow-brand-red/20 hover:shadow-brand-red/40 transition-all"
            >
              <Phone className="w-3.5 h-3.5" />
              Call: {CONTACT_INFO.phone}
            </motion.a>
          </motion.div>

          {/* quick links */}
          <motion.div
            className="md:col-span-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h5 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-widest mb-5">
              Quick Links
            </h5>
            <ul className="space-y-2.5">
              {quickLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-brand-red" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* contact details */}
          <motion.div
            className="md:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h5 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-widest mb-5">
              Business Details
            </h5>
            <div className="space-y-4">
              {[
                {
                  icon: MapPin,
                  text: "410, Navdi Bandar Rd, Near Athwa Arcade, Kharwawad, Athwa Gate, Surat, Gujarat 395001",
                },
                {
                  icon: Phone,
                  text: CONTACT_INFO.formattedPhone,
                },
                {
                  icon: Briefcase,
                  text: "GSTIN: 24AVZPG7614G1Z9",
                },
                {
                  icon: Mail,
                  text: CONTACT_INFO.email,
                },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex gap-3 items-start group">
                  <div className="p-1.5 rounded-lg bg-brand-red/10 text-brand-red shrink-0 mt-0.5">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs text-slate-600 dark:text-slate-400 group-hover:text-slate-800 group-hover:dark:text-slate-200 transition-colors leading-relaxed">
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent mb-6" />

        {/* bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500 dark:text-slate-600">
          <span>© {new Date().getFullYear()} PC Infotech / Logoline Enterprise. All Rights Reserved.</span>
          <span className="flex items-center gap-1.5">
            Made with <Heart className="w-3 h-3 text-brand-red fill-brand-red" /> in Surat, Gujarat
          </span>
        </div>
      </div>
    </footer>
  );
}
