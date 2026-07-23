"use client";

import React, { use, useState, useEffect } from "react";
import { sparePartService, ISparePart } from "../../../lib/api";
import { Sparkles, ArrowLeft, ShoppingBag, ShieldCheck, HelpCircle, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { getWhatsAppLink as getGlobalWhatsAppLink } from "@/lib/constants/contact";

// ── Inline image gallery sub-component ────────────────────────────────────────
function SparePartImageGallery({ images, partName }: { images: string[]; partName: string }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setActiveIndex((i) => (i + 1) % images.length);

  return (
    <div className="flex flex-col gap-4 w-full h-full">
      {/* Main viewer */}
      <div className="relative flex-1 flex items-center justify-center min-h-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={images[activeIndex]}
            src={images[activeIndex]}
            alt={`${partName} - image ${activeIndex + 1}`}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-contain"
          />
        </AnimatePresence>

        {/* Prev / Next arrows — only if multiple images */}
        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow flex items-center justify-center hover:bg-white dark:hover:bg-slate-700 transition-all cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4 text-slate-700 dark:text-slate-300" />
            </button>
            <button
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow flex items-center justify-center hover:bg-white dark:hover:bg-slate-700 transition-all cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4 text-slate-700 dark:text-slate-300" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnail strip — only if multiple images */}
      {images.length > 1 && (
        <div className="flex gap-2 justify-center flex-wrap px-2">
          {images.map((url, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-14 h-14 rounded-xl border-2 overflow-hidden shrink-0 transition-all cursor-pointer ${
                i === activeIndex
                  ? "border-brand-blue dark:border-brand-red scale-105 shadow-md"
                  : "border-slate-200 dark:border-slate-700 opacity-60 hover:opacity-100 hover:border-slate-400"
              }`}
              aria-label={`View image ${i + 1}`}
            >
              <img src={url} alt={`thumb ${i + 1}`} className="w-full h-full object-contain bg-white dark:bg-slate-900" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function SparePartDetailPage({ params }: PageProps) {
  const router = useRouter();
  const { id } = use(params);
  const [sparePart, setSparePart] = useState<ISparePart | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const isLoggedIn = !!localStorage.getItem("userName");
    if (!isLoggedIn) {
      e.preventDefault();
      sessionStorage.setItem("redirectAfterLogin", window.location.pathname);
      router.push("/auth");
    }
  };

  useEffect(() => {
    let active = true;
    const fetchSparePart = async () => {
      setLoading(true);
      try {
        const response = await sparePartService.getSparePartByIdOrSlug(id);
        if (active) {
          if (response.success && response.data.sparePart) {
            setSparePart(response.data.sparePart);
            setError(null);
          } else {
            setError(response.message || "Spare part not found.");
          }
        }
      } catch (err) {
        if (active) {
          const errMsg =
            err && typeof err === "object" && "message" in err
              ? String((err as { message: string }).message)
              : "An error occurred while loading spare part details.";
          setError(errMsg);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchSparePart();
    return () => { active = false; };
  }, [id]);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);

  const getWhatsAppLink = () => {
    if (!sparePart) return "#";
    const parentName =
      typeof sparePart.product === "object" && sparePart.product
        ? sparePart.product.name
        : "Genuine Model";
    const text = `Hello PC Infotech! 👋
I'm interested in purchasing/inquiring about this original spare part:
━━━━━━━━━━━━━━━━━━━━
📦 Part Name: ${sparePart.name}
🔢 Part No (SKU): ${sparePart.sku}
🏷️ Brand: ${sparePart.brand || "HP/Canon"}
💻 For Model: ${parentName}
🔧 Compatibility: ${sparePart.compatibleModels || sparePart.modelNumber || "Compatible with original models"}
💰 Price Indicator: ${formatPrice(sparePart.price)}
━━━━━━━━━━━━━━━━━━━━
Please let me know availability and store pickup/fitting timings. Thanks!`;
    return getGlobalWhatsAppLink(text);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-slate-50 dark:bg-[#0b0f17]">
        <div className="animate-pulse space-y-6 max-w-4xl w-full px-4 grid md:grid-cols-12 gap-8">
          <div className="md:col-span-5 aspect-square bg-slate-200 dark:bg-slate-800 rounded-[36px]" />
          <div className="md:col-span-7 space-y-4 py-4">
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/4" />
            <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
            <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-1/3" />
            <div className="space-y-2 pt-6">
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full" />
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !sparePart) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-slate-50 dark:bg-[#0b0f17] text-center px-4">
        <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-2">Spare Part Not Found</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto">
          {error || "The spare part item you are looking for does not exist in our catalog."}
        </p>
        <Link href="/spare-parts" className="px-6 py-3 rounded-xl bg-brand-blue text-white font-bold text-xs">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const brandName = sparePart.brand || "HP/Canon";
  const parentName =
    typeof sparePart.product === "object" && sparePart.product
      ? sparePart.product.name
      : "Genuine Model";
  const categoryName = sparePart.category?.name || "Spare Parts";

  const allImages: string[] =
    sparePart.images?.length > 0
      ? sparePart.images.map((img) => img.url)
      : [(sparePart.thumbnail as { url: string } | undefined)?.url || "/image/hp_image.webp"];

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#0b0f17] min-h-screen">
      {/* Top Navigation Header */}
      <section className="py-6 bg-white dark:bg-[#080c12] border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link
            href="/spare-parts"
            className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-brand-blue dark:hover:text-brand-red transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Spare Parts</span>
          </Link>
          <span className="text-[10px] font-semibold text-slate-400">SKU: {sparePart.sku}</span>
        </div>
      </section>

      {/* Main Details Panel */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-5 space-y-4">
            {/* Main gallery viewer */}
            <div className="glass-panel rounded-[36px] border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 shadow-md overflow-hidden relative aspect-square flex items-center justify-center p-8">
              <SparePartImageGallery images={allImages} partName={sparePart.name} />
            </div>

            {/* Genuine Spare Guarantee */}
            <div className="glass-panel p-6 rounded-3xl border border-brand-blue/10 bg-brand-blue/5 dark:bg-brand-blue/10 flex items-start gap-4">
              <ShieldCheck className="w-6 h-6 text-brand-blue shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-white">PC Infotech Genuine Spare Guarantee</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-normal font-semibold">
                  All spare parts supplied and fitted by PC Infotech are 100% original manufacturer replacements backed by standard warranty protection.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Info */}
          <div className="lg:col-span-7 space-y-8">

            {/* Title Block */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 dark:text-brand-red">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{brandName} Genuine replacement part</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                {sparePart.name}
              </h1>
              <div className="flex items-center gap-3 pt-2">
                <span className="text-2xl font-black text-brand-blue dark:text-brand-red">
                  {formatPrice(sparePart.price)}
                </span>
                <span className="text-xs px-2.5 py-1 bg-green-500/10 text-green-600 rounded-md font-bold uppercase tracking-wider">
                  In Stock - Ready to Fit
                </span>
              </div>
            </div>

            <hr className="border-slate-200/50 dark:border-slate-800/50" />

            {/* Description */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-300 uppercase tracking-wider">
                Part Summary
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                {sparePart.shortDescription}
              </p>
              {sparePart.fullDescription && (
                <div
                  className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed pt-2 font-medium"
                  dangerouslySetInnerHTML={{ __html: sparePart.fullDescription }}
                />
              )}
            </div>

            {/* Compatibility */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-300 uppercase tracking-wider">
                Device Compatibility
              </h3>
              <div className="p-4 bg-slate-100/50 dark:bg-slate-900/60 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <p>• <span className="text-slate-400">Primary Product:</span> {parentName}</p>
                <p>• <span className="text-slate-400">Category Group:</span> {categoryName}</p>
                <p>• <span className="text-slate-400">Compatible Models:</span> {sparePart.compatibleModels || sparePart.modelNumber || "Compatible with original models"}</p>
              </div>
            </div>

            {/* Technical Specifications */}
            {sparePart.specifications && sparePart.specifications.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-300 uppercase tracking-wider">
                  Technical Specifications
                </h3>
                <div className="border border-slate-200 dark:border-slate-800/80 rounded-2xl overflow-hidden bg-white dark:bg-slate-900/30">
                  <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {sparePart.specifications.map((spec) => (
                        <tr key={spec.key} className="hover:bg-slate-50 dark:hover:bg-slate-900/20 transition-colors">
                          <td className="px-6 py-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase w-1/3">
                            {spec.key}
                          </td>
                          <td className="px-6 py-4 text-xs font-semibold text-slate-700 dark:text-slate-200">
                            {spec.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href={getWhatsAppLink()}
                onClick={handleWhatsAppClick}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-4 bg-[#25d366] hover:bg-[#20ba5a] text-white font-bold rounded-2xl text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-lg shadow-green-500/10 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Enquire or Buy via WhatsApp</span>
              </a>
              <Link
                href="/contact"
                className="flex-1 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 font-bold rounded-2xl text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Contact Engineer</span>
              </Link>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
