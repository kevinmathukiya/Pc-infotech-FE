"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { Menu, X, Phone, Sun, Moon, User, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";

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
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);

    // Initial theme detection
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
      setTheme("dark");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
      setTheme("light");
    }

    // Read initial userName from localStorage
    setUserName(localStorage.getItem("userName"));

    // Event listener for dynamic auth state sync (triggered on the same window)
    const handleStorageChange = () => {
      setUserName(localStorage.getItem("userName"));
    };
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const toggleTheme = () => {
    if (theme === "dark") {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      setTheme("light");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
      setTheme("dark");
      localStorage.setItem("theme", "dark");
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem("userName");
    localStorage.removeItem("userToken");
    setUserName(null);
    router.push("/");
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white dark:bg-[#0b0f17] border-b border-slate-200/80 dark:border-slate-800/80 ${
          scrolled
            ? "py-3 shadow-md"
            : "py-4.5"
        }`}
      >
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Logo className="h-10 w-auto" textSize="text-xl sm:text-2xl" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {navItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`text-xs uppercase tracking-wider font-bold transition-colors duration-200 ${
                      isActive
                        ? "text-brand-red font-extrabold"
                        : "text-slate-600 dark:text-slate-300 hover:text-brand-red dark:hover:text-brand-red"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* CTA & Theme toggler */}
            <div className="hidden md:flex items-center gap-4">
              {/* Theme Toggle Button */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-brand-red dark:text-slate-400 dark:hover:text-brand-red hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
                aria-label="Toggle Color Theme"
              >
                {theme === "dark" ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
              </button>

              <a
                href="tel:9925435034"
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-brand-blue/20 text-brand-blue hover:bg-brand-blue hover:text-white dark:border-brand-red/20 dark:text-slate-100 dark:hover:bg-brand-red transition-all duration-300 text-xs font-bold"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call Expert</span>
              </a>

              {userName ? (
                <div className="flex items-center gap-3 pl-2 border-l border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
                    <User className="h-3.5 w-3.5 text-brand-blue dark:text-brand-red" />
                    <span>Hi, {userName}!</span>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="p-2 rounded-xl text-slate-400 hover:text-brand-red dark:text-slate-500 dark:hover:text-brand-red transition-all cursor-pointer"
                    title="Sign Out"
                  >
                    <LogOut className="h-4.5 w-4.5" />
                  </button>
                </div>
              ) : (
                <Link
                  href="/auth"
                  className="flex items-center gap-1 px-4 py-2 rounded-full bg-brand-blue dark:bg-brand-red hover:bg-brand-blue-dark dark:hover:bg-brand-red-dark text-white text-xs font-bold transition-all duration-300 shadow-md cursor-pointer"
                >
                  <User className="h-3.5 w-3.5" />
                  <span>Sign In</span>
                </Link>
              )}
            </div>

            {/* Mobile Menu Actions */}
            <div className="flex flex-row items-center gap-2 md:hidden">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle Color Theme"
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[60px] z-40 md:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b0f17] shadow-xl py-6 px-4 flex flex-col gap-4"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`py-3 px-4 rounded-xl text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-brand-blue/5 text-brand-blue dark:bg-brand-red/5 dark:text-brand-red font-bold"
                        : "text-slate-700 dark:text-slate-200 hover:bg-brand-blue/5 hover:text-brand-blue dark:hover:bg-brand-red/5 dark:hover:text-brand-red"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <hr className="border-slate-200 dark:border-slate-800 my-2" />
            <div className="flex flex-col gap-3">
              {userName ? (
                <div className="flex flex-col gap-3 p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200/40 dark:border-slate-800/50">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-white">
                    <User className="h-5 w-5 text-brand-blue" />
                    <span>Logged in as: {userName}</span>
                  </div>
                  <button
                    onClick={() => {
                      handleSignOut();
                      setIsOpen(false);
                    }}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-red-500/10 hover:bg-red-500 hover:text-white text-red-500 text-sm font-bold transition-all cursor-pointer border border-red-500/20"
                  >
                    <LogOut className="h-4.5 w-4.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <Link
                  href="/auth"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-white font-bold transition-all text-center border border-slate-200 dark:border-slate-800 text-sm cursor-pointer"
                >
                  <User className="h-5 w-5" />
                  <span>My Support Account</span>
                </Link>
              )}
              <a
                href="tel:9925435034"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-brand-blue text-white font-bold hover:bg-brand-blue-dark transition-all text-center text-sm"
              >
                <Phone className="h-5 w-5" />
                <span>Call: 9925435034</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
