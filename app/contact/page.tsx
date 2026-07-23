"use client";

import React from "react";
import EnquiryForm from "../../components/EnquiryForm";
import { motion } from "framer-motion";
import { MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#0b0f17] min-h-screen">
      {/* Enquiry Contact component */}
      <EnquiryForm />

      {/* Embedded Map Section */}
      <section className="py-12 bg-slate-100/50 dark:bg-[#080c12]/40 border-t border-slate-200/40 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-12 gap-8 items-stretch">
            {/* Map Address details */}
            <div className="md:col-span-4 flex flex-col justify-between bg-white dark:bg-slate-900/60 p-6 rounded-2xl border border-slate-200/40 dark:border-slate-800/80">
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-brand-red" />
                  <span>Find Us in Surat</span>
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">
                  Our store is located near Athwa Arcade, Athwa Gate, Surat. It is easily accessible with convenient parking facilities.
                </p>
                <div className="text-xs text-slate-500 space-y-1">
                  <span className="font-bold flex items-center gap-1 text-slate-700 dark:text-slate-300">
                    <MapPin className="w-3.5 h-3.5 text-brand-red" />
                    <span>Landmark:</span>
                  </span>
                  <span>410, Navdi Bandar Rd, Near Athwa Arcade, Kharwawad, Athwa Gate, Surat, Gujarat 395001</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-3">
                <Clock className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs font-bold text-slate-700 dark:text-slate-300">Working Hours</h5>
                  <p className="text-xs text-slate-500 mt-1 leading-normal">
                    Monday - Saturday<br />
                    10:00 AM - 08:00 PM<br />
                    <span className="text-brand-red font-semibold">Sunday Closed</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Embedded Iframe */}
            <div className="md:col-span-8 h-96 min-h-[350px] rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800/80 shadow-md">
              <iframe
                title="PC Infotech Store Location"
                src="https://maps.google.com/maps?q=410,+Navdi+Bandar+Rd,+Near+Athwa+Arcade,+Kharwawad,+Athwa+Gate,+Surat,+Gujarat+395001&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full transition-all"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
