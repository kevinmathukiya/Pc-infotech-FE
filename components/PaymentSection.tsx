"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, CreditCard, QrCode, Landmark, ShieldCheck } from "lucide-react";

export default function PaymentSection() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, fieldId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const paymentData = {
    holder: "LOGOLINE ENTERPRISE",
    bank: "HDFC Bank",
    account: "50200029875556",
    ifsc: "HDFC0001701",
    upi: "9712697700@hdfc",
  };

  return (
    <section id="payment" className="py-20 bg-slate-50 dark:bg-[#0b0f17] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100/80 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400 mb-3">
            <ShieldCheck className="w-4 h-4" />
            <span>Secure Digital Payments</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Easy Payment Options
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Send payments directly to our official bank account or scan the UPI QR code below for instant billing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Card 1: Bank Transfer details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-panel p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 bg-white/80 dark:bg-slate-900/80 hover:shadow-lg transition-all"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-brand-blue/10 rounded-2xl text-brand-blue">
                <Landmark className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Bank Details</h3>
                <p className="text-xs text-slate-500">Official LOGOLINE ENTERPRISE Account</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Account Holder */}
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800/60">
                <span className="text-xs text-slate-400 block mb-0.5">Account Holder Name</span>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{paymentData.holder}</span>
              </div>

              {/* Bank Name */}
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800/60">
                <span className="text-xs text-slate-400 block mb-0.5">Bank Name</span>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{paymentData.bank}</span>
              </div>

              {/* Account Number */}
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block mb-0.5">Account Number</span>
                  <span className="text-sm font-extrabold tracking-wide text-brand-blue dark:text-slate-200 select-all font-mono">
                    {paymentData.account}
                  </span>
                </div>
                <button
                  onClick={() => handleCopy(paymentData.account, "account")}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 transition-colors relative"
                  aria-label="Copy Account Number"
                >
                  {copiedField === "account" ? (
                    <Check className="w-4 h-4 text-emerald-500 animate-scale" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* IFSC Code */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block mb-0.5">IFSC Code</span>
                  <span className="text-sm font-extrabold tracking-wide text-slate-800 dark:text-slate-200 select-all font-mono">
                    {paymentData.ifsc}
                  </span>
                </div>
                <button
                  onClick={() => handleCopy(paymentData.ifsc, "ifsc")}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 transition-colors relative"
                  aria-label="Copy IFSC"
                >
                  {copiedField === "ifsc" ? (
                    <Check className="w-4 h-4 text-emerald-500 animate-scale" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Card 2: UPI / QR Code scan */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-panel p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 bg-white/80 dark:bg-slate-900/80 hover:shadow-lg transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-brand-red/10 rounded-2xl text-brand-red">
                  <QrCode className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Scan & Pay</h3>
                  <p className="text-xs text-slate-500">Pay Instantly via BHIM UPI or Net Banking</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3.5 bg-slate-100/60 dark:bg-slate-950/60 border border-slate-200/30 dark:border-slate-800/30 rounded-2xl mb-6">
                <div className="truncate pr-3">
                  <span className="text-xs text-slate-400 block mb-0.5">UPI ID</span>
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-200 font-mono truncate select-all">
                    {paymentData.upi}
                  </span>
                </div>
                <button
                  onClick={() => handleCopy(paymentData.upi, "upi")}
                  className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 transition-colors shrink-0"
                  aria-label="Copy UPI ID"
                >
                  {copiedField === "upi" ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Simulated UPI Scan code mock graphic */}
            <div className="flex items-center gap-4 bg-white dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/60">
              <div className="w-20 h-20 shrink-0 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200/40 dark:border-slate-800 flex items-center justify-center relative overflow-hidden">
                {/* SVG mock QR Code */}
                <svg className="w-16 h-16 opacity-75 dark:opacity-90" viewBox="0 0 100 100" fill="currentColor">
                  {/* Outer markers */}
                  <path d="M5 5h30v30H5V5zm4 4v22h22V9H9zM5 65h30v30H5V65zm4 4v22h22V69H9zM65 5h30v30H65V5zm4 4v22h22V9H69z" />
                  <path d="M12 12h16v16H12V12zm0 60h16v16H12V72zm60-60h16v16H72V12z" />
                  {/* Random pixels to look like QR */}
                  <path d="M45 10h10v10H45zm5 15h10v15H50zm15 35h5v5h-5zm10 5h5v10h-5zm0-15h10v5H75zm-15 0h5v10h-5zm-5 15h5v5h-5zm-10 10h15v5H45zm5 5h5v5h-5zm35 5h10v5H85zm5-10h5v5h-5zM45 45h5v10h-5zm10 5h10v5H55zm5-15h5v15h-5zm10 5h10v5H70z" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">Scan to Transfer</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-normal">
                  Open GPay, PhonePe, Paytm or HDFC Mobile banking app, choose "Scan QR" and point your camera here.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
