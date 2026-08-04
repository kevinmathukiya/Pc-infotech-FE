"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { Menu, X, Phone, Sun, Moon, User, LogOut, Zap } from "lucide-react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import Logo from "./Logo";
import { CONTACT_INFO } from "@/lib/constants/contact";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Spare Parts", href: "/spare-parts" },
  { label: "Services", href: "/services" },
  { label: "FAQs", href: "/faqs" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Locations", href: "/locations" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [userName, setUserName] = useState<string | null>(null);
  const lastScrollY = useRef(0);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const diff = latest - lastScrollY.current;
    setScrolled(latest > 20);
    if (latest > 80) {
      setHidden(diff > 0 && latest > 200);
    }
    lastScrollY.current = latest;
  });

  useEffect(() => {
    setHidden(false);
    setScrolled(false);
    lastScrollY.current = 0;
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = savedTheme === "dark" || (!savedTheme && systemPrefersDark);

    if (isDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }
    const t = setTimeout(() => setTheme(isDark ? "dark" : "light"), 0);
    const u = setTimeout(() => setUserName(localStorage.getItem("userName")), 0);

    const handleStorageChange = () => setUserName(localStorage.getItem("userName"));
    window.addEventListener("storage", handleStorageChange);

    return () => {
      clearTimeout(t);
      clearTimeout(u);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.classList.toggle("light", next === "light");
    localStorage.setItem("theme", next);
    setTheme(next);
  };
  const handleSignOut = () => {
    localStorage.removeItem("userName");
    localStorage.removeItem("userToken");
    setUserName(null);
    window.dispatchEvent(new Event("storage"));
    router.push("/");
  };

  if (pathname === "/auth" || pathname === "/forgot-password") return null;

  return (
    <>
      <motion.header
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
            ? "py-3 bg-white/90 dark:bg-[#06090f]/90 backdrop-blur-2xl shadow-lg shadow-black/5 border-b border-slate-200/50 dark:border-slate-800/50"
            : "py-4 bg-transparent"
          }`}
      >
        {/* top accent line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-blue via-[#3b7ea1] to-brand-red" />

        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center relative group">
              <Logo className="h-10 w-auto" textSize="text-xl sm:text-2xl" />
              {/* hover glow behind logo */}
              <div className="absolute inset-0 bg-brand-blue/5 rounded-xl scale-0 group-hover:scale-100 transition-transform duration-300 -z-10" />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1.5 xl:gap-3 relative">
              {navItems.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`relative px-2.5 xl:px-3.5 py-2 rounded-xl text-[10px] xl:text-[11px] uppercase tracking-widest font-bold transition-colors duration-200 ${isActive
                        ? "text-white"
                        : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      }`}
                  >
                    <span className="relative z-10">{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        className="absolute inset-0 bg-gradient-to-r from-brand-blue to-brand-red rounded-xl z-0"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right side CTAs */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-4">
              {/* Theme toggle */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-brand-red/30 hover:text-brand-red transition-all cursor-pointer bg-white/60 dark:bg-slate-900/60 backdrop-blur"
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={theme}
                    initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {theme === "dark" ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-700" />}
                  </motion.div>
                </AnimatePresence>
              </motion.button>

              {/* Call button */}
              <motion.a
                href={`tel:${CONTACT_INFO.phone}`}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-1 px-3 xl:px-4 py-2 rounded-full border border-brand-blue/25 dark:border-brand-red/25 text-brand-blue dark:text-brand-red hover:bg-brand-blue hover:text-white dark:hover:bg-brand-red dark:hover:text-white transition-all text-[11px] xl:text-xs font-bold shadow-sm"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call Expert</span>
              </motion.a>

              {/* User / Sign In */}
              {userName ? (
                <div className="flex items-center gap-1.5 pl-2 border-l border-slate-200 dark:border-slate-700">
                  <span className="text-[11px] xl:text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1">
                    <User className="h-3.5 w-3.5 text-brand-blue dark:text-brand-red" />
                    Hi, {userName}!
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    onClick={handleSignOut}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-brand-red transition-colors cursor-pointer"
                    title="Sign Out"
                  >
                    <LogOut className="h-4 w-4" />
                  </motion.button>
                </div>
              ) : (
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/auth"
                    className="flex items-center gap-1 px-3 xl:px-4 py-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-red text-white text-[11px] xl:text-xs font-bold shadow-md hover:shadow-lg hover:shadow-brand-red/25 transition-all"
                  >
                    <User className="h-3.5 w-3.5" />
                    <span>Sign In</span>
                  </Link>
                </motion.div>
              )}
            </div>

            {/* Mobile: theme + hamburger */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {theme === "dark" ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-slate-700" />}
              </button>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={isOpen ? "close" : "open"}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                  </motion.div>
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
            />
            {/* panel */}
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-50 lg:hidden w-80 bg-white dark:bg-[#0a0e18] shadow-2xl flex flex-col"
            >
              {/* panel top accent */}
              <div className="h-1 bg-gradient-to-r from-brand-blue to-brand-red" />

              <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800">
                <Logo className="h-9 w-auto" textSize="text-xl" />
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <X className="h-5 w-5" />
                </motion.button>
              </div>

              <div className="flex-1 overflow-y-auto py-4 px-4 space-y-1">
                {navItems.map((item, i) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href));
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.3 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center py-3 px-4 rounded-2xl text-sm font-semibold transition-all ${isActive
                            ? "bg-gradient-to-r from-brand-blue to-brand-red text-white shadow-md"
                            : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                          }`}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                {userName ? (
                  <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl space-y-3">
                    <p className="text-xs font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                      <User className="h-4 w-4 text-brand-blue" />
                      Logged in as: {userName}
                    </p>
                    <button
                      onClick={() => { handleSignOut(); setIsOpen(false); }}
                      className="w-full py-2.5 rounded-xl bg-red-50 dark:bg-red-950/30 text-red-500 text-sm font-bold border border-red-100 dark:border-red-900/40 hover:bg-red-500 hover:text-white transition-all"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/auth"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-gradient-to-r from-brand-blue to-brand-red text-white font-bold text-sm shadow-lg"
                  >
                    <User className="h-4 w-4" />
                    Sign In / Register
                  </Link>
                )}
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl border-2 border-brand-blue dark:border-brand-red text-brand-blue dark:text-brand-red font-bold text-sm hover:bg-brand-blue dark:hover:bg-brand-red hover:text-white dark:hover:text-white transition-all"
                >
                  <Phone className="h-4 w-4" />
                  Call: {CONTACT_INFO.phone}
                </a>
                <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 font-semibold">
                  <Zap className="h-3 w-3 text-brand-red" />
                  Express 2-Hour Fix Available
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
