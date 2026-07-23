"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send, ExternalLink, Calendar, CheckSquare } from "lucide-react";
import { useRouter } from "next/navigation";

import { axiosInstance } from "@/lib/api/axiosInstance";
import { CONTACT_INFO, getWhatsAppLink } from "@/lib/constants/contact";

export default function EnquiryForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const saveInquiryToBackend = async () => {
    try {
      const validEmail = formData.email && formData.email.includes("@") ? formData.email.trim() : "customer@pcinfotech.in";
      const cleanMobile = formData.mobile.replace(/\D/g, "");
      const validMobile = cleanMobile.length >= 10 ? cleanMobile : (cleanMobile + "0000000000").slice(0, 10);
      const validMessage = formData.message.trim().length >= 10
        ? formData.message.trim()
        : `${formData.message.trim()} - Website Inquiry Details`;

      await axiosInstance.post("/contact", {
        name: formData.name.trim() || "Website Visitor",
        mobile: validMobile,
        email: validEmail,
        subject: "Website Service Enquiry",
        message: validMessage,
      });
    } catch (err) {
      console.error("Failed to save inquiry to backend database:", err);
    }
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.mobile || !formData.message) return;

    const text = `Hi PC Infotech! 👋
I have a service enquiry from your website:
━━━━━━━━━━━━━━━━━━━━
👤 Name: ${formData.name}
📞 Mobile: ${formData.mobile}
📧 Email: ${formData.email || "Not Provided"}
💬 Message: ${formData.message}
━━━━━━━━━━━━━━━━━━━━`;

    const url = getWhatsAppLink(text);
    window.open(url, "_blank");
    setSubmitted(true);

    // Save to DB in background so Admin receives it in Contact Inbox without blocking popup
    saveInquiryToBackend().catch((err) => console.error("Failed to save inquiry:", err));
  };

  const handleEmailSubmit = () => {
    if (!formData.name || !formData.mobile || !formData.message) return;

    const subject = `Service Enquiry from ${formData.name}`;
    const body = `Name: ${formData.name}\nMobile: ${formData.mobile}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;

    const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    setSubmitted(true);

    // Save to DB in background
    saveInquiryToBackend().catch((err) => console.error("Failed to save inquiry:", err));
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-[#080c12] relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-brand-red/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left panel: Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Get in Touch
              </h2>
              <p className="mt-4 text-slate-600 dark:text-slate-400">
                Have a printer error or a slow laptop? Reach out or visit our store in Athwa Gate, Surat. Our technicians are ready to assist you.
              </p>
            </div>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex gap-4">
                <div className="p-3.5 bg-brand-blue/10 dark:bg-brand-blue/5 border border-brand-blue/10 rounded-2xl text-brand-blue shrink-0 h-fit">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">Store Address</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-normal">
                    410, Navdi Bandar Rd, Near Athwa Arcade, Kharwawad, Athwa Gate, Surat, Gujarat 395001
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=410,+Navdi+Bandar+Rd,+Near+Athwa+Arcade,+Kharwawad,+Athwa+Gate,+Surat,+Gujarat+395001"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-red hover:underline mt-2"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Call Details */}
              <div className="flex gap-4">
                <div className="p-3.5 bg-brand-red/10 dark:bg-brand-red/5 border border-brand-red/10 rounded-2xl text-brand-red shrink-0 h-fit">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">Call Support</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Direct Line: <a href={`tel:${CONTACT_INFO.phone}`} className="font-bold hover:text-brand-blue transition-colors">{CONTACT_INFO.phone}</a>
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="p-3.5 bg-brand-blue/10 dark:bg-brand-blue/5 border border-brand-blue/10 rounded-2xl text-brand-blue shrink-0 h-fit">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">Email Address</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    <a href={`mailto:${CONTACT_INFO.email}`} className="font-semibold hover:text-brand-red transition-colors">
                      {CONTACT_INFO.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Extra meta tags */}
            <div className="p-5 bg-slate-50 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500 font-semibold">GSTIN Registration:</span>
                <span className="font-mono font-bold text-slate-700 dark:text-slate-300">24AVZPG7614G1Z9</span>
              </div>
              <hr className="border-slate-200/60 dark:border-slate-800 my-3" />
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500 font-semibold">WhatsApp Updates:</span>
                <a
                  href="https://whatsapp.com/channel/0029VaAzFCmF1YlULzcr8B2O"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-brand-blue hover:text-brand-red flex items-center gap-1"
                >
                  <span>Follow Channel</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right panel: Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-panel p-8 sm:p-10 rounded-3xl border border-slate-200/60 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/90 shadow-xl"
            >
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Send an Enquiry</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 leading-normal">
                Fill out the quick form below. You can send this request instantly to our team using WhatsApp or Email.
              </p>

              <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Denish Goswami"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:border-brand-blue dark:focus:border-brand-red outline-none text-sm text-slate-800 dark:text-slate-100 transition-all font-semibold"
                    />
                  </div>
                  <div>
                    <label htmlFor="mobile" className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      id="mobile"
                      name="mobile"
                      required
                      value={formData.mobile}
                      onChange={handleChange}
                      placeholder="e.g. 9999999999"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:border-brand-blue dark:focus:border-brand-red outline-none text-sm text-slate-800 dark:text-slate-100 transition-all font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. client@domain.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:border-brand-blue dark:focus:border-brand-red outline-none text-sm text-slate-800 dark:text-slate-100 transition-all font-semibold"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                    Describe your problem *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe issue (e.g. HP LaserJet 1020 Paper Jam error OR Laptop hinge replacement needed)"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:border-brand-blue dark:focus:border-brand-red outline-none text-sm text-slate-800 dark:text-slate-100 transition-all leading-relaxed font-semibold resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
                  <button
                    type="submit"
                    className="flex-1 py-3.5 rounded-xl bg-[#25d366] text-white hover:bg-[#20ba5a] text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-500/10 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send on WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleEmailSubmit}
                    className="flex-1 py-3.5 rounded-xl bg-brand-blue text-white hover:bg-brand-blue-dark text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email</span>
                  </button>
                </div>
              </form>

              {submitted && (
                <div className="mt-4 p-3 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-xs font-semibold rounded-xl text-center border border-emerald-100 dark:border-emerald-900/60">
                  Form pre-filled. Please check the opened window to finish sending!
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
