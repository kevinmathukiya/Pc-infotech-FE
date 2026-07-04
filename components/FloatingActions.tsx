"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* WhatsApp Callout */}
      <a
        href="https://wa.me/9925435034?text=Hi%20PC%20Infotech,%20I'm%20interested%20in%20your%20repair%20services.%20Please%20guide%20me."
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-[#25d366] text-white rounded-full shadow-lg shadow-green-500/25 hover:bg-[#20ba5a] hover:scale-105 active:scale-95 transition-all pulse-action cursor-pointer"
        aria-label="Contact on WhatsApp"
      >
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.47L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.387 1.968 13.923 1.94 12.01 1.94c-5.438 0-9.862 4.37-9.866 9.8.001 2.018.524 3.99 1.517 5.727l-.955 3.488 3.56-.934zM19.1 11.66c-.3-.15-1.785-.88-2.07-.98-.28-.1-.49-.15-.7.15-.2.3-.77.98-.95 1.18-.18.2-.35.23-.65.08-.3-.15-1.264-.47-2.405-1.49-1.14-1.01-1.91-2.27-2.13-2.65-.22-.38-.02-.59.18-.74.18-.14.38-.43.58-.68.2-.25.28-.43.4-.73.15-.3.07-.55-.03-.75s-.7-1.7-1-2.42c-.28-.68-.57-.59-.78-.6-.2-.01-.43-.01-.65-.01-.22 0-.58.08-.88.4-.3.32-1.15 1.13-1.15 2.75 0 1.62 1.18 3.19 1.35 3.42.17.23 2.31 3.54 5.6 4.96.78.34 1.39.54 1.87.7 1 .31 1.9.27 2.62.16.8-.12 2.47-.99 2.82-1.95.35-.96.35-1.79.25-1.95-.1-.15-.38-.25-.68-.4z" />
        </svg>
      </a>

      {/* Scroll Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="flex items-center justify-center w-14 h-14 bg-brand-blue text-white rounded-full shadow-lg shadow-brand-blue/20 hover:bg-brand-blue-dark hover:scale-105 active:scale-95 transition-all cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
