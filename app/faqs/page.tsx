"use client";

import React, { useState, useEffect } from "react";
import { serviceService } from "../../lib/api";
import { 
  Sparkles, 
  HelpCircle, 
  ChevronDown, 
  Search, 
  Printer, 
  Laptop, 
  Wrench, 
  BookOpen, 
  ArrowRight,
  Phone,
  ThumbsUp,
  ThumbsDown,
  Share2,
  Check,
  MessageCircle,
  AlertCircle
} from "lucide-react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import { CONTACT_INFO, getWhatsAppLink } from "@/lib/constants/contact";

interface FAQItem {
  question: string;
  answer: string;
  category: "Printer Care" | "Laptop Care" | "Spare Parts";
}

const STATIC_FAQS: FAQItem[] = [
  {
    question: "How do I clear a paper jam on an HP LaserJet printer?",
    answer: "Turn off the printer first. Open the toner access door, remove the print cartridge, and gently pull the jammed paper straight out (do not yank it at an angle to avoid tearing). Check if there are any tiny torn bits of paper left inside. Reinstall the cartridge and try again. If it jams repeatedly, the pickup roller or separation pad likely needs replacement.",
    category: "Printer Care",
  },
  {
    question: "Why are some colors missing on my Canon PIXMA/G-Series printout?",
    answer: "Faded prints or missing color lines are usually caused by air bubbles in the ink tubing or dried ink clogging the printhead nozzle. Run a 'Nozzle Check' from your computer's print utility to identify the failing color. Try running 1-2 standard 'Cleaning' cycles. If that doesn't solve it, a deep printhead flush or manual tubing priming is required.",
    category: "Printer Care",
  },
  {
    question: "My laptop takes minutes to boot up and load apps. Can it be repaired?",
    answer: "Yes, this is almost always caused by a failing or slow mechanical Hard Disk Drive (HDD). Upgrading your laptop to a high-speed Solid State Drive (SSD) and expanding the RAM to 8GB or 16GB will give it an immediate 5x speed boost, making it feel brand new. We perform these upgrades in 2 hours with data migration.",
    category: "Laptop Care",
  },
  {
    question: "Are the laptop batteries, screens, and keyboards you supply original?",
    answer: "Yes, we stock only original keyboards, batteries, screen panels, fusers, and inks directly sourced from official HP and Canon channels in Surat. All replacements are backed by store/brand warranty.",
    category: "Spare Parts",
  },
  {
    question: "How do I know if my laptop battery needs replacement?",
    answer: "If your laptop runs out of battery quickly (lasts less than 1 hour), shuts down suddenly without warning, or if Windows shows a 'Service Battery' warning, it needs replacement. We offer same-day replacements for HP and other brands with warranty.",
    category: "Spare Parts",
  },
  {
    question: "Do you supply original printer rollers, fusers, and inks in Surat?",
    answer: "Yes, we supply genuine HP and Canon fuser kits, pickup rollers, printheads, and ink bottles. Using genuine spares prevents paper jams and prints fading over time.",
    category: "Spare Parts",
  },
  {
    question: "Do you perform laptop RAM and SSD upgrades, and do you supply the parts?",
    answer: "Yes, we supply and install high-speed DDR4/DDR5 RAM and NVMe SSDs from top brands like Crucial, Kingston, and WD. We handle the hardware installation and full OS data migration so you do not lose any files, completing the process in 2 hours.",
    category: "Spare Parts",
  },
];

const CATEGORIES = [
  { id: "All", label: "All FAQs", icon: HelpCircle },
  { id: "Printer Care", label: "Printer Care", icon: Printer },
  { id: "Laptop Care", label: "Laptop Care", icon: Laptop },
  { id: "Spare Parts", label: "Spare Parts", icon: Wrench },
] as const;


const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring" as const, stiffness: 260, damping: 25 }
  }
};

export default function FAQsPage() {
  const [faqs, setFaqs] = useState<FAQItem[]>(STATIC_FAQS);
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Printer Care" | "Laptop Care" | "Spare Parts">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);
  
  // Track votes: question -> { helpful, unhelpful, userVote }
  const [votes, setVotes] = useState<Record<string, { helpful: number; unhelpful: number; userVote: "up" | "down" | null }>>({});
  
  // Copy state for share button: question -> boolean
  const [copiedQuestion, setCopiedQuestion] = useState<string | null>(null);

  // Load backend FAQs
  useEffect(() => {
    let active = true;
    const fetchServiceFaqs = async () => {
      try {
        const response = await serviceService.getAllServices({ limit: 100 });
        if (active && response.success && response.data.services) {
          const dbExtracted: FAQItem[] = [];
          
          response.data.services.forEach((s) => {
            if (s.faq && s.faq.length > 0) {
              s.faq.forEach((f) => {
                let category: FAQItem["category"] | null = null;
                const catStr = (s.serviceCategory || "").toLowerCase();
                const qText = (f.question || "").toLowerCase();
                const aText = (f.answer || "").toLowerCase();

                const isSpares = qText.includes("spare") || qText.includes("part") || qText.includes("cartridge") || qText.includes("battery") || qText.includes("keyboard") || qText.includes("screen") || qText.includes("ram") || qText.includes("ssd") || aText.includes("part") || aText.includes("spare");

                if (catStr.includes("printer")) {
                  category = isSpares ? "Spare Parts" : "Printer Care";
                } else if (catStr.includes("laptop") || catStr.includes("pc")) {
                  category = isSpares ? "Spare Parts" : "Laptop Care";
                } else if (catStr.includes("spare") || catStr.includes("part")) {
                  category = "Spare Parts";
                }

                if (category) {
                  if (!STATIC_FAQS.some(item => item.question.toLowerCase() === f.question.toLowerCase())) {
                    dbExtracted.push({
                      question: f.question,
                      answer: f.answer,
                      category,
                    });
                  }
                }
              });
            }
          });

          if (dbExtracted.length > 0) {
            setFaqs([...STATIC_FAQS, ...dbExtracted]);
          }
        }
      } catch (err) {
        console.error("Failed to load service FAQs", err);
      }
    };

    fetchServiceFaqs();
    return () => {
      active = false;
    };
  }, []);

  // Initialize helpful/unhelpful counts
  useEffect(() => {
    const initialVotes: typeof votes = {};
    faqs.forEach((faq) => {
      if (!votes[faq.question]) {
        const lengthMod = (faq.question.length % 15) + 8;
        initialVotes[faq.question] = {
          helpful: lengthMod,
          unhelpful: Math.floor(lengthMod / 5),
          userVote: null,
        };
      } else {
        initialVotes[faq.question] = votes[faq.question];
      }
    });
    setVotes(initialVotes);
  }, [faqs]);

  // Helper to generate slug for URL hash
  const getFaqSlug = (question: string) => {
    return question
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
  };

  // URL Hash Deep Linking
  useEffect(() => {
    if (typeof window !== "undefined" && faqs.length > 0) {
      const handleHashChange = () => {
        const hash = window.location.hash;
        if (hash) {
          const slug = decodeURIComponent(hash.replace("#", ""));
          const foundFaq = faqs.find(f => getFaqSlug(f.question) === slug);
          if (foundFaq) {
            setSelectedCategory(foundFaq.category);
            
            setTimeout(() => {
              const filteredList = faqs.filter(f => foundFaq.category === f.category || selectedCategory === "All");
              const idx = filteredList.findIndex(f => getFaqSlug(f.question) === slug);
              if (idx !== -1) {
                setOpenFAQIndex(idx);
                setTimeout(() => {
                  const el = document.getElementById(slug);
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth", block: "center" });
                  }
                }, 200);
              }
            }, 100);
          }
        }
      };

      handleHashChange();
      window.addEventListener("hashchange", handleHashChange);
      return () => window.removeEventListener("hashchange", handleHashChange);
    }
  }, [faqs]);

  const toggleFAQ = (index: number) => {
    setOpenFAQIndex(openFAQIndex === index ? null : index);
  };

  const handleVote = (question: string, type: "up" | "down") => {
    const current = votes[question];
    if (!current) return;

    let newHelpful = current.helpful;
    let newUnhelpful = current.unhelpful;
    let newUserVote: "up" | "down" | null = type;

    if (current.userVote === type) {
      if (type === "up") newHelpful--;
      else newUnhelpful--;
      newUserVote = null;
      toast.success("Feedback removed", { icon: "🧹" });
    } else {
      if (current.userVote === "up") newHelpful--;
      if (current.userVote === "down") newUnhelpful--;

      if (type === "up") {
        newHelpful++;
        toast.success("Glad to hear that was helpful!", { icon: "🎉" });
      } else {
        newUnhelpful++;
        toast.error("Thanks for the feedback. We will improve it!", { icon: "📝" });
      }
    }

    setVotes({
      ...votes,
      [question]: {
        helpful: newHelpful,
        unhelpful: newUnhelpful,
        userVote: newUserVote,
      },
    });
  };

  const handleShare = (question: string) => {
    if (typeof window !== "undefined") {
      const slug = getFaqSlug(question);
      const url = `${window.location.origin}${window.location.pathname}#${slug}`;
      navigator.clipboard.writeText(url).then(() => {
        setCopiedQuestion(question);
        toast.success("Direct link copied to clipboard!", { icon: "🔗" });
        setTimeout(() => setCopiedQuestion(null), 2000);
      }).catch(() => {
        toast.error("Failed to copy link");
      });
    }
  };

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = selectedCategory === "All" || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryStyle = (cat: FAQItem["category"], isOpen: boolean) => {
    switch (cat) {
      case "Printer Care":
        return {
          badge: "bg-sky-500/10 text-sky-500 dark:text-sky-400 border-sky-500/20",
          border: isOpen ? "border-sky-500/40 dark:border-sky-500/35" : "border-slate-200/80 dark:border-slate-850/80",
          glow: isOpen ? "shadow-sky-500/10 dark:shadow-sky-500/5" : ""
        };
      case "Laptop Care":
        return {
          badge: "bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 border-indigo-500/20",
          border: isOpen ? "border-indigo-500/40 dark:border-indigo-500/35" : "border-slate-200/80 dark:border-slate-850/80",
          glow: isOpen ? "shadow-indigo-500/10 dark:shadow-indigo-500/5" : ""
        };
      case "Spare Parts":
      default:
        return {
          badge: "bg-amber-500/10 text-amber-500 dark:text-amber-400 border-amber-500/20",
          border: isOpen ? "border-amber-500/40 dark:border-amber-500/35" : "border-slate-200/80 dark:border-slate-850/80",
          glow: isOpen ? "shadow-amber-500/10 dark:shadow-amber-500/5" : ""
        };
    }
  };

  const getCategoryIcon = (cat: FAQItem["category"]) => {
    switch (cat) {
      case "Printer Care":
        return Printer;
      case "Laptop Care":
        return Laptop;
      case "Spare Parts":
      default:
        return Wrench;
    }
  };

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#070b11] min-h-screen text-slate-800 dark:text-slate-100 transition-colors duration-300">
      <Toaster position="bottom-right" reverseOrder={false} />
      
      {/* ═══════════════════════════════════════════════ HERO HEADER */}
      <section className="relative py-28 bg-slate-100/50 dark:bg-[#090e18] border-b border-slate-200 dark:border-slate-900/60 overflow-hidden">
        {/* Gridded background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000003_1px,transparent_1px),linear-gradient(to_bottom,#00000003_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-200/20 to-slate-50 dark:from-slate-950/60 dark:to-slate-950/90 pointer-events-none z-10" />
        
        {/* Glowing floating ambient spheres */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-40 dark:opacity-100">
          <motion.div
            animate={{
              x: [0, 80, -40, 0],
              y: [0, -60, 40, 0],
              scale: [1, 1.15, 0.9, 1],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[-10%] left-[10%] w-[350px] h-[350px] rounded-full bg-[#1b4965]/15 filter blur-[90px]"
          />
          <motion.div
            animate={{
              x: [0, -60, 80, 0],
              y: [0, 50, -40, 0],
              scale: [1, 0.9, 1.1, 1],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[-10%] right-[15%] w-[400px] h-[400px] rounded-full bg-[#f25c54]/15 filter blur-[100px]"
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-20">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-slate-200/50 dark:bg-white/5 border border-slate-300/30 dark:border-white/10 text-slate-600 dark:text-slate-300 mb-6 select-none"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Support &amp; Diagnostics Center</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-tight"
          >
            IT repairs <span className="text-brand-red">&amp; Spares FAQ</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-5 text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed font-semibold"
          >
            Certified troubleshooting steps for HP &amp; Canon printer care, laptop performance fixes, and original spare part diagnostics in Surat.
          </motion.p>
          
          {/* Search Box */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 max-w-lg mx-auto"
          >
            <div className="relative flex items-center shadow-2xl rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 backdrop-blur-md focus-within:border-brand-blue dark:focus-within:border-brand-red/50 transition-all p-1">
              <Search className="w-5 h-5 text-slate-400 dark:text-slate-450 absolute left-4 pointer-events-none" />
              <input
                type="text"
                placeholder="Search queries or keywords (e.g. paper jam, battery)..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setOpenFAQIndex(null);
                }}
                className="w-full pl-12 pr-12 py-3 bg-transparent text-slate-900 dark:text-white text-sm font-semibold outline-none placeholder-slate-400 dark:placeholder-slate-400"
              />
              {searchQuery ? (
                <button
                  onClick={() => { setSearchQuery(""); setOpenFAQIndex(null); }}
                  className="absolute right-4 text-slate-400 hover:text-slate-900 dark:hover:text-white font-bold text-xs cursor-pointer"
                >
                  ✕
                </button>
              ) : (
                <kbd className="hidden sm:inline-block absolute right-4 px-2 py-0.5 text-[9px] font-bold text-slate-400 bg-slate-100 dark:bg-white/10 rounded-md">
                  /
                </kbd>
              )}
            </div>
            
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════ MAIN CONTENT SECTION */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-grow">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Support Widget Card (order-last on mobile, sticky left on desktop) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 order-last lg:order-first">
            <div className="rounded-[28px] bg-white dark:bg-[#0c111c] border border-slate-200 dark:border-slate-850/80 shadow-md p-6 text-center lg:text-left flex flex-col gap-5 select-none">
              <div className="space-y-2">
                <div className="inline-flex p-3 rounded-2xl bg-brand-blue/5 dark:bg-brand-red/5 text-brand-blue dark:text-brand-red mx-auto lg:mx-0">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black uppercase tracking-wider text-brand-blue dark:text-brand-red">
                  Still have questions?
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                  Can&apos;t find the diagnostics solution? Get chip-level motherboard diagnostics or doorstep hardware maintenance swaps from our engineers in Surat.
                </p>
              </div>
              
              <div className="flex flex-col gap-2.5">
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="px-5 py-3 rounded-xl bg-slate-950 dark:bg-white text-white dark:text-slate-950 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm hover:scale-102"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Support</span>
                </a>
                
                <a
                  href={getWhatsAppLink("Hello PC Infotech! 👋 I have an inquiry regarding IT repairs.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm hover:scale-102"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white text-emerald-500 border-none" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Category Tabs and FAQ list */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Horizontal Category Tab selector */}
            <div className="flex flex-wrap items-center lg:justify-start justify-center gap-2 pb-4 border-b border-slate-200/40 dark:border-slate-850/40">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isActive = selectedCategory === cat.id;
                
                const count = cat.id === "All" 
                  ? faqs.length 
                  : faqs.filter(f => f.category === cat.id).length;

                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setOpenFAQIndex(null);
                    }}
                    className={`px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-wider transition-all relative flex items-center gap-2 group overflow-hidden border ${
                      isActive 
                        ? "text-white border-transparent shadow-md shadow-brand-blue/10 dark:shadow-brand-red/10" 
                        : "bg-white dark:bg-[#0c111c] text-slate-550 dark:text-slate-400 hover:text-slate-855 dark:hover:text-white border-slate-200/60 dark:border-slate-855 hover:border-slate-350 dark:hover:border-slate-700 cursor-pointer"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeCategoryTabHorizontal"
                        className="absolute inset-0 bg-gradient-to-r from-[#1b4965] to-[#123348] dark:from-[#f25c54] dark:to-[#d64a42] z-0"
                        transition={{ type: "spring", stiffness: 350, damping: 28 }}
                      />
                    )}
                    
                    <span className="relative z-10 flex items-center gap-1.5">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{cat.label}</span>
                    </span>
                    
                    <span className={`relative z-10 text-[8.5px] font-black px-1.5 py-0.5 rounded-full ${
                      isActive 
                        ? "bg-white/20 text-white" 
                        : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Search result banner */}
            {searchQuery && (
              <div className="p-4 rounded-2xl bg-brand-blue/5 border border-brand-blue/10 dark:bg-brand-red/5 dark:border-brand-red/10 text-xs sm:text-sm font-bold flex items-center justify-between text-slate-600 dark:text-slate-400 w-full">
                <span>
                  Showing {filteredFaqs.length} {filteredFaqs.length === 1 ? "result" : "results"} for search term &quot;{searchQuery}&quot;
                </span>
                <button
                  onClick={() => { setSearchQuery(""); setOpenFAQIndex(null); }}
                  className="text-brand-blue dark:text-brand-red hover:underline cursor-pointer"
                >
                  Clear Search
                </button>
              </div>
            )}

            {/* Single-Column Glassmorphic FAQ Card Stack */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="space-y-4 w-full"
            >
              {filteredFaqs.map((faq, index) => {
                const isOpen = openFAQIndex === index;
                const slug = getFaqSlug(faq.question);
                const theme = getCategoryStyle(faq.category, isOpen);
                
                return (
                  <motion.div
                    layout
                    id={slug}
                    key={faq.question}
                    className={`rounded-[24px] border ${theme.border} bg-white/70 dark:bg-slate-900/40 p-5 transition-all duration-300 ${
                      isOpen ? `shadow-xl ${theme.glow} bg-white dark:bg-[#0c111c]` : "hover:border-slate-350 dark:hover:border-slate-700 hover:shadow-sm"
                    }`}
                  >
                    {/* Accordion header button toggler */}
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full text-left flex justify-between items-start gap-4 cursor-pointer select-none group"
                    >
                      <div className="space-y-2">
                        {/* Category badge */}
                        <span className={`inline-flex items-center gap-1.5 text-[8.5px] uppercase font-black tracking-widest px-2.5 py-0.5 rounded-full border ${theme.badge}`}>
                          {React.createElement(getCategoryIcon(faq.category), { className: "w-3 h-3" })}
                          <span>{faq.category}</span>
                        </span>
                        <h3 className={`text-sm sm:text-base font-black leading-snug transition-colors duration-205 ${
                          isOpen ? "text-brand-blue dark:text-brand-red" : "text-slate-850 dark:text-slate-150 group-hover:text-[#1b4965] dark:group-hover:text-[#f25c54]"
                        }`}>
                          {faq.question}
                        </h3>
                      </div>
                      <span className={`mt-1 shrink-0 p-1.5 rounded-xl transition-all duration-205 ${
                        isOpen ? "bg-brand-blue/10 dark:bg-brand-red/10 text-brand-blue dark:text-brand-red" : "bg-slate-100 dark:bg-slate-900 text-slate-400"
                      }`}>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                      </span>
                    </button>

                    {/* Collapsible Answer block */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs sm:text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300 font-semibold space-y-4">
                            <p>{faq.answer}</p>
                            
                            {/* Vote widget and copy links inside footer */}
                            <div className="pt-3 border-t border-slate-100/50 dark:border-slate-800/40 flex flex-wrap items-center justify-between gap-4">
                              {/* Vote buttons */}
                              <div className="flex items-center gap-2.5">
                                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                                  Was this helpful?
                                </span>
                                <div className="flex items-center gap-1">
                                  <button
                                    onClick={() => handleVote(faq.question, "up")}
                                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[10px] font-black transition-all cursor-pointer ${
                                      votes[faq.question]?.userVote === "up"
                                        ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/30"
                                        : "bg-slate-50 dark:bg-slate-900 border-slate-200/60 dark:border-slate-800 text-slate-550 dark:text-slate-450 hover:bg-slate-100 dark:hover:bg-slate-850"
                                    }`}
                                  >
                                    <ThumbsUp className="w-3.5 h-3.5" />
                                    <span>Yes ({votes[faq.question]?.helpful || 0})</span>
                                  </button>
                                  <button
                                    onClick={() => handleVote(faq.question, "down")}
                                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[10px] font-black transition-all cursor-pointer ${
                                      votes[faq.question]?.userVote === "down"
                                        ? "bg-brand-red/10 text-brand-red border-brand-red/30"
                                        : "bg-slate-50 dark:bg-slate-900 border-slate-200/60 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-850"
                                    }`}
                                  >
                                    <ThumbsDown className="w-3.5 h-3.5" />
                                    <span>No ({votes[faq.question]?.unhelpful || 0})</span>
                                  </button>
                                </div>
                              </div>
                              
                              {/* Share Copier Link */}
                              <button
                                onClick={() => handleShare(faq.question)}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200/60 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer"
                              >
                                {copiedQuestion === faq.question ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                                ) : (
                                  <Share2 className="w-3.5 h-3.5" />
                                )}
                                <span>{copiedQuestion === faq.question ? "Copied!" : "Share Link"}</span>
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Empty matching result board */}
            {filteredFaqs.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20 bg-white/40 dark:bg-slate-900/10 border border-dashed border-slate-200/80 dark:border-slate-800/80 rounded-[28px] p-8 text-slate-400 dark:text-slate-500 flex flex-col items-center justify-center gap-4 w-full"
              >
                <AlertCircle className="w-11 h-11 text-slate-400 dark:text-slate-500 animate-pulse" />
                <div>
                  <h3 className="text-base font-black text-slate-800 dark:text-white">
                    No matching FAQs found
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-sm leading-relaxed font-semibold">
                    Adjust search keywords or choose another help category.
                  </p>
                </div>
                <button
                  onClick={() => { setSearchQuery(""); setSelectedCategory("All"); setOpenFAQIndex(null); }}
                  className="mt-2 px-5 py-2 bg-slate-950 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                >
                  Reset Filters
                </button>
              </motion.div>
            )}

          </div>

        </div>

      </section>

      {/* CTA Bottom Section */}
      <section className="bg-slate-100 dark:bg-slate-950/20 py-20 border-t border-slate-200 dark:border-white/5 transition-colors duration-300 select-none">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Need doorstep IT repair service?
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed font-semibold">
            Book professional services for printers, laptops, CCTV installations and AMCs. Our Surat engineers will resolve the issue.
          </p>
          <div className="mt-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-black text-xs uppercase tracking-widest hover:scale-102 hover:bg-slate-850 dark:hover:bg-slate-100 transition-all cursor-pointer shadow-lg shadow-slate-900/10 dark:shadow-white/5"
            >
              <span>Explore Servicing Portfolios</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
