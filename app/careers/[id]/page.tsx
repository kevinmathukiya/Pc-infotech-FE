"use client";

import React, { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import { careerService, ICareer } from "../../../lib/api/careerService";
import { jobApplicationService } from "../../../lib/api/jobApplicationService";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Briefcase,
  Award,
  CheckCircle,
  Upload,
  FileText,
  Check,
  AlertCircle,
  Sparkles,
  Send,
  CheckCircle2,
  X,
  User,
  Mail,
  Phone,
  MessageSquare
} from "lucide-react";
import Link from "next/link";
import { CONTACT_INFO } from "@/lib/constants/contact";

export default function JobDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const [career, setCareer] = useState<ICareer | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  // UI states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!id) return;
    let isMounted = true;
    careerService.getCareerById(id).then((res) => {
      if (!isMounted) return;
      if (res.success && res.data?.career) {
        setCareer(res.data.career);
      } else {
        setError(res.message || "Job posting not found.");
      }
      setLoading(false);
    }).catch((err: unknown) => {
      if (!isMounted) return;
      console.error(err);
      const errorObj = err as { message?: string };
      setError(errorObj?.message || "An unexpected error occurred while loading job details.");
      setLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, [id]);

  // Drag and drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      validateAndSetFile(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      validateAndSetFile(file);
    }
  };

  const validateAndSetFile = (file: File) => {
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];
    if (!allowedTypes.includes(file.type)) {
      toast.error("Invalid file type. Only PDF and Word (.doc/.docx) files are supported.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("File size too large. Maximum size allowed is 10MB.");
      return;
    }
    setResumeFile(file);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !phone.trim()) {
      toast.error("Please fill in your name, email, and phone number.");
      return;
    }

    if (!resumeFile) {
      toast.error("Please upload your resume file to submit the application.");
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("career", id);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("resume", resumeFile);
      if (coverLetter.trim()) {
        formData.append("coverLetter", coverLetter);
      }

      const res = await jobApplicationService.submitApplication(formData);
      if (res.success) {
        setIsSubmitted(true);
        toast.success("Application submitted successfully!");
      } else {
        toast.error(res.message || "Failed to submit job application.");
      }
    } catch (err: unknown) {
      console.error(err);
      const errorObj = err as { message?: string };
      toast.error(errorObj?.message || "An unexpected error occurred during submission.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[80vh] flex-col items-center justify-center gap-3 bg-slate-50 dark:bg-[#06090f]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-brand-red" />
        <p className="text-xs uppercase tracking-widest text-slate-400 font-black animate-pulse">Loading Position Details...</p>
      </div>
    );
  }

  if (error || !career) {
    return (
      <div className="min-h-screen pt-28 pb-16 flex items-center justify-center bg-slate-50 dark:bg-[#06090f] px-4">
        <div className="text-center p-8 border border-red-500/20 bg-red-500/5 rounded-3xl max-w-md mx-auto space-y-4">
          <AlertCircle className="mx-auto text-red-500" size={40} />
          <p className="text-sm font-bold text-red-500">{error || "Job posting details not found."}</p>
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-black uppercase tracking-wider"
          >
            <ArrowLeft size={14} />
            <span>Return to Careers</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 sm:pt-28 pb-16 bg-slate-50 dark:bg-[#06090f] text-slate-800 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden">

      {/* Background ambient lighting */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-brand-blue/8 rounded-full filter blur-[140px] orb-animate pointer-events-none" />
      <div className="absolute top-80 right-1/4 w-[450px] h-[450px] bg-brand-red/8 rounded-full filter blur-[140px] orb-animate-slow pointer-events-none" />

      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto space-y-6 sm:space-y-8 relative z-10">

        {/* Navigation Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <Link
            href="/careers"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#0a0f1d] border border-slate-200/70 dark:border-slate-800 text-xs font-black text-slate-700 dark:text-slate-200 hover:text-brand-blue dark:hover:text-brand-red transition-all shadow-sm cursor-pointer hover:scale-102 w-fit"
          >
            <ArrowLeft size={15} />
            <span>Back to All Open Positions</span>
          </Link>

          <span className="inline-flex items-center justify-center text-[10px] font-black uppercase tracking-widest px-3.5 py-1.5 bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 dark:text-brand-red rounded-full border border-brand-blue/20 dark:border-brand-red/20 w-fit">
            {career.department} Department
          </span>
        </motion.div>

        {/* Spatial Grid Layout */}
        <div className="grid gap-8 lg:grid-cols-12 items-start">

          {/* Left Column: Job Description & Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="glass-panel border border-slate-200/70 dark:border-slate-800 bg-white/90 dark:bg-[#0a101d]/90 backdrop-blur-2xl rounded-[36px] p-6 sm:p-10 space-y-8 shadow-xl">

              {/* Header Banner Image */}
              {career.image?.url && (
                <div className="relative w-full h-64 sm:h-80 overflow-hidden rounded-2xl border border-slate-200/40 dark:border-slate-800">
                  <img
                    src={career.image.url}
                    alt={career.title}
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />
                </div>
              )}

              {/* Role Title Block */}
              <div className="space-y-4">
                <div className="inline-flex items-center gap-1.5 text-xs font-black text-brand-blue dark:text-brand-red uppercase tracking-widest">
                  <Sparkles className="w-4 h-4" />
                  <span>Authorized Technical Position</span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
                  {career.title}
                </h1>

                {/* Meta pills bar */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-[#101726] border border-slate-200/60 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200">
                    <MapPin size={14} className="text-brand-red shrink-0" />
                    <span>{career.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-[#101726] border border-slate-200/60 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200">
                    <Briefcase size={14} className="text-brand-blue shrink-0" />
                    <span>{career.type}</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-[#101726] border border-slate-200/60 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200">
                    <Award size={14} className="text-amber-500 shrink-0" />
                    <span>Experience: {career.experienceLevel}</span>
                  </div>
                </div>
              </div>

              {/* Job Overview Description */}
              <div className="border-t border-slate-100 dark:border-slate-800/80 pt-6 space-y-3">
                <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Role Overview &amp; Key Responsibilities</h3>
                <div
                  className="prose dark:prose-invert max-w-none text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-semibold"
                  dangerouslySetInnerHTML={{ __html: career.description }}
                />
              </div>

              {/* Requirements List */}
              <div className="border-t border-slate-100 dark:border-slate-800/80 pt-6 space-y-4">
                <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Required Skills &amp; Qualifications</h3>
                <div className="grid gap-3">
                  {career.requirements.map((req, index) => (
                    <div key={index} className="flex gap-3 items-start p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800/80">
                      <CheckCircle2 className="text-emerald-500 shrink-0 mt-0.5 w-4 h-4" />
                      <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">{req}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              {career.benefits && career.benefits.length > 0 && (
                <div className="border-t border-slate-100 dark:border-slate-800/80 pt-6 space-y-4">
                  <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Perks &amp; Employee Benefits</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {career.benefits.map((benefit, index) => (
                      <div key={index} className="flex gap-2.5 items-start p-3.5 rounded-2xl bg-brand-blue/5 dark:bg-brand-blue/10 border border-brand-blue/10">
                        <Check className="text-brand-blue dark:text-sky-400 shrink-0 mt-0.5 w-4 h-4" />
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </motion.div>

          {/* Right Column: Sticky Application Form */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-panel border border-emerald-500/30 bg-emerald-500/5 backdrop-blur-2xl rounded-[36px] p-8 text-center space-y-6 shadow-2xl"
                >
                  <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle className="w-10 h-10 animate-bounce" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-slate-900 dark:text-white">Application Received!</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-300 font-semibold leading-relaxed">
                      Thank you for applying to the <span className="text-brand-blue dark:text-brand-red font-bold">{career.title}</span> position at PC Infotech. Our HR recruitment desk will review your profile and reach out via phone/email shortly.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setName("");
                      setEmail("");
                      setPhone("");
                      setCoverLetter("");
                      setResumeFile(null);
                    }}
                    className="w-full py-3.5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-md hover:scale-102"
                  >
                    Submit Another Application
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="glass-panel border border-slate-200/70 dark:border-slate-800 bg-white/90 dark:bg-[#0a101d]/90 backdrop-blur-2xl rounded-[36px] p-6 sm:p-8 space-y-6 shadow-2xl lg:sticky lg:top-28"
                >
                  <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                    <h3 className="text-base font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                      <Upload className="w-4 h-4 text-brand-red" />
                      <span>Apply For This Position</span>
                    </h3>
                    <p className="text-xs text-slate-500 font-semibold mt-1">
                      Direct submission to PC Infotech recruitment team.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 flex items-center gap-1">
                        <User className="w-3 h-3 text-brand-blue" />
                        <span>Full Name *</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Rahul Patel"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={isSubmitting}
                        required
                        className="w-full bg-slate-100/80 dark:bg-[#0b101c] border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:border-brand-blue dark:focus:border-brand-red transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 flex items-center gap-1">
                        <Mail className="w-3 h-3 text-brand-blue" />
                        <span>Email Address *</span>
                      </label>
                      <input
                        type="email"
                        placeholder="e.g. rahul@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isSubmitting}
                        required
                        className="w-full bg-slate-100/80 dark:bg-[#0b101c] border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:border-brand-blue dark:focus:border-brand-red transition-all"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 flex items-center gap-1">
                        <Phone className="w-3 h-3 text-brand-blue" />
                        <span>Mobile / Phone Number *</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="e.g. 9999999999"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        disabled={isSubmitting}
                        required
                        className="w-full bg-slate-100/80 dark:bg-[#0b101c] border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:border-brand-blue dark:focus:border-brand-red transition-all"
                      />
                    </div>

                    {/* Cover Note */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 flex items-center gap-1">
                        <MessageSquare className="w-3 h-3 text-brand-blue" />
                        <span>Cover Note / Summary (Optional)</span>
                      </label>
                      <textarea
                        placeholder="Briefly state your hardware repair experience..."
                        value={coverLetter}
                        onChange={(e) => setCoverLetter(e.target.value)}
                        disabled={isSubmitting}
                        rows={3}
                        className="w-full bg-slate-100/80 dark:bg-[#0b101c] border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:border-brand-blue dark:focus:border-brand-red transition-all resize-none leading-relaxed"
                      />
                    </div>

                    {/* Drag and Drop Upload */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-black tracking-widest text-slate-400 block">
                        Resume File (PDF / Word) *
                      </label>

                      <div
                        onDragEnter={handleDrag}
                        onDragOver={handleDrag}
                        onDragLeave={handleDrag}
                        onDrop={handleDrop}
                        onClick={triggerFileInput}
                        className={`border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 relative ${dragActive
                          ? "border-brand-red bg-brand-red/5 scale-[0.98]"
                          : resumeFile
                            ? "border-emerald-500/40 bg-emerald-500/5"
                            : "border-slate-200 dark:border-slate-800 hover:border-brand-blue dark:hover:border-brand-red bg-slate-50 dark:bg-[#0b101c]"
                          }`}
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileChange}
                          disabled={isSubmitting}
                          className="hidden"
                        />

                        {resumeFile ? (
                          <>
                            <div className="flex items-center gap-2">
                              <FileText className="text-emerald-500 w-6 h-6 animate-bounce" />
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setResumeFile(null);
                                }}
                                className="p-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-500 hover:text-red-500 transition-colors"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <span className="text-xs font-bold text-slate-800 dark:text-white truncate max-w-[220px]" title={resumeFile.name}>
                              {resumeFile.name}
                            </span>
                            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-extrabold uppercase">
                              {(resumeFile.size / (1024 * 1024)).toFixed(2)} MB · File Ready
                            </span>
                          </>
                        ) : (
                          <>
                            <Upload className="text-slate-400 w-6 h-6" />
                            <span className="text-xs text-slate-600 dark:text-slate-300 font-bold leading-snug">
                              Drag &amp; drop resume or <span className="text-brand-blue dark:text-brand-red underline">browse</span>
                            </span>
                            <span className="text-[9px] text-slate-400 font-semibold tracking-wider uppercase">
                              PDF, DOC, DOCX up to 10MB
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-brand-blue to-brand-red text-white text-xs font-black uppercase tracking-widest shadow-lg shadow-brand-red/20 hover:shadow-brand-red/40 hover:scale-102 transition-all cursor-pointer disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-2 mt-4"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Application</span>
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>
  );
}
