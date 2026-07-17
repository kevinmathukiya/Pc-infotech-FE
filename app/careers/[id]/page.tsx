"use client";

import React, { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { careerService, ICareer } from "../../../lib/api/careerService";
import { jobApplicationService } from "../../../lib/api/jobApplicationService";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, MapPin, Briefcase, Award, CheckCircle, Upload, FileText, Check, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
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

  const fetchCareer = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await careerService.getCareerById(id);
      if (res.success && res.data?.career) {
        setCareer(res.data.career);
      } else {
        setError(res.message || "Job posting not found.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "An unexpected error occurred while loading job details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchCareer();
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
    const allowedTypes = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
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
      toast.error("Please fill in name, email, and phone number.");
      return;
    }

    if (!resumeFile) {
      toast.error("Please upload your resume file to apply.");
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
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || "An unexpected error occurred during submission.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[80vh] flex-col items-center justify-center gap-3 bg-slate-50 dark:bg-[#070b13]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-brand-red" />
        <p className="text-xs uppercase tracking-widest text-slate-400 font-bold animate-pulse">Loading details...</p>
      </div>
    );
  }

  if (error || !career) {
    return (
      <div className="min-h-screen pt-28 pb-16 flex items-center justify-center bg-slate-50 dark:bg-[#070b13]">
        <div className="text-center p-8 border border-red-500/20 bg-red-500/5 rounded-3xl max-w-md mx-auto space-y-4">
          <AlertCircle className="mx-auto text-red-500" size={40} />
          <p className="text-sm font-semibold text-red-500">{error || "Job posting details not found."}</p>
          <Link href="/careers" className="btn-secondary text-xs inline-flex items-center gap-1.5 py-2.5 px-4 rounded-xl">
            <ArrowLeft size={14} /> Back to Open Positions
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-16 bg-slate-50 dark:bg-[#070b13] text-slate-800 dark:text-slate-100 transition-colors duration-300">
      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto space-y-8">
        
        {/* Navigation Back Link */}
        <Link
          href="/careers"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-brand-blue dark:hover:text-brand-red transition-colors"
        >
          <ArrowLeft size={15} />
          Back to Careers list
        </Link>

        {/* Layout Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          
          {/* Left Column: Job description requirements details */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-panel border border-slate-200/50 dark:border-slate-800 bg-white/70 dark:bg-[#0a101d]/70 backdrop-blur-xl rounded-3xl p-6 sm:p-8 space-y-6 shadow-lg">
              {career.image?.url && (
                <div className="relative w-full h-60 sm:h-72 overflow-hidden rounded-2xl border border-slate-200/40 dark:border-slate-800">
                  <img
                    src={career.image.url}
                    alt={career.title}
                    className="object-cover w-full h-full"
                  />
                </div>
              )}
              
              <div>
                <span className="text-[10px] uppercase tracking-widest font-extrabold text-brand-blue dark:text-brand-red">
                  {career.department}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white mt-1.5">
                  {career.title}
                </h1>
                
                <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 text-xs text-slate-500 dark:text-slate-400 font-semibold">
                  <span className="flex items-center gap-1"><MapPin size={13} /> {career.location}</span>
                  <span className="flex items-center gap-1"><Briefcase size={13} /> {career.type}</span>
                  <span className="flex items-center gap-1"><Award size={13} /> Exp: {career.experienceLevel}</span>
                </div>
              </div>

              {/* HTML Description */}
              <div className="border-t border-slate-100 dark:border-slate-850 pt-6 space-y-4">
                <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider">Job Description</h3>
                <div
                  className="prose dark:prose-invert max-w-none text-sm text-slate-650 dark:text-slate-355 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: career.description }}
                />
              </div>

              {/* Requirements */}
              <div className="border-t border-slate-100 dark:border-slate-850 pt-6 space-y-4">
                <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider">Job Requirements & Skills</h3>
                <ul className="space-y-3 text-sm text-slate-650 dark:text-slate-300">
                  {career.requirements.map((req, index) => (
                    <li key={index} className="flex gap-2 items-start">
                      <Check size={14} className="text-emerald-500 shrink-0 mt-1" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              {career.benefits && career.benefits.length > 0 && (
                <div className="border-t border-slate-100 dark:border-slate-850 pt-6 space-y-4">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider">Perks & Benefits</h3>
                  <ul className="space-y-3 text-sm text-slate-650 dark:text-slate-300">
                    {career.benefits.map((benefit, index) => (
                      <li key={index} className="flex gap-2 items-start">
                        <CheckCircle size={14} className="text-brand-blue shrink-0 mt-1" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Apply Form */}
          <div>
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-panel border border-emerald-500/30 bg-emerald-500/5 backdrop-blur-xl rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-xl"
                >
                  <CheckCircle className="mx-auto text-emerald-500 animate-bounce" size={48} />
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white">Application Submitted!</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
                    Thank you for applying to the {career.title} position. Our recruiting team will review your resume and contact you soon.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="btn-secondary w-full text-xs font-bold py-2.5 rounded-xl cursor-pointer"
                  >
                    Apply Again / Submit Another
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="glass-panel border border-slate-200/50 dark:border-slate-800 bg-white/80 dark:bg-[#0a101d]/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl sticky top-28"
                >
                  <div className="border-b border-slate-100 dark:border-slate-850 pb-3">
                    <h3 className="text-base font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
                      <Upload size={16} className="text-brand-red" />
                      Apply for this Position
                    </h3>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4 text-xs font-bold">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-450">Full Name</label>
                      <input
                        type="text"
                          placeholder="Enter your full name"
                                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={isSubmitting}
                        required
                        className="w-full bg-slate-50 dark:bg-[#0b101c] border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-blue dark:focus:ring-brand-red"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-450">Email Address</label>
                      <input
                        type="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isSubmitting}
                        required
                        className="w-full bg-slate-50 dark:bg-[#0b101c] border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-blue dark:focus:ring-brand-red"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-450">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="Enter your phone number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        disabled={isSubmitting}
                        required
                        className="w-full bg-slate-50 dark:bg-[#0b101c] border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-blue dark:focus:ring-brand-red"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-450">Cover Letter (Optional)</label>
                      <textarea
                        placeholder="Introduce yourself, your key experience details..."
                        value={coverLetter}
                        onChange={(e) => setCoverLetter(e.target.value)}
                        disabled={isSubmitting}
                        rows={3}
                        className="w-full bg-slate-50 dark:bg-[#0b101c] border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-blue dark:focus:ring-brand-red resize-none"
                      />
                    </div>

                    {/* Resume drag-and-drop zone */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-450">Resume PDF / DOCX File</label>
                      
                      <div
                        onDragEnter={handleDrag}
                        onDragOver={handleDrag}
                        onDragLeave={handleDrag}
                        onDrop={handleDrop}
                        onClick={triggerFileInput}
                        className={`border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${
                          dragActive
                            ? "border-brand-red bg-brand-red/5 scale-[0.98]"
                            : resumeFile
                              ? "border-emerald-500/40 bg-emerald-500/5"
                              : "border-slate-200/60 dark:border-slate-800 hover:border-brand-blue/30 dark:hover:border-brand-red/30 bg-slate-50/50 dark:bg-[#0b101c]/50"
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
                            <FileText className="text-emerald-500 animate-pulse" size={28} />
                            <span className="text-xs font-semibold text-slate-800 dark:text-white truncate max-w-[200px]" title={resumeFile.name}>
                              {resumeFile.name}
                            </span>
                            <span className="text-[10px] text-slate-450 uppercase font-bold">
                              {(resumeFile.size / (1024 * 1024)).toFixed(2)} MB
                            </span>
                          </>
                        ) : (
                          <>
                            <Upload className="text-slate-400" size={26} />
                            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-snug">
                              Drag & drop or <span className="text-brand-blue dark:text-brand-red hover:underline">browse</span>
                            </span>
                            <span className="text-[9px] text-slate-400 tracking-wider">
                              Supports PDF, DOC, DOCX up to 10MB
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full h-11 flex items-center justify-center gap-1.5 glow-accent text-xs uppercase font-extrabold tracking-widest mt-4 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? "Submitting Application..." : "Submit Application"}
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
