"use client";

import React, { use, useState, useEffect } from "react";
import { productService, IProduct } from "../../../lib/api";
import { Sparkles, ArrowLeft, CheckCircle2, ShoppingBag, ShieldCheck, HelpCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const router = useRouter();
  const { id } = use(params); // id is the slug parameter in Next.js router
  const [product, setProduct] = useState<IProduct | null>(null);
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
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const response = await productService.getProductBySlug(id);
        if (active) {
          if (response.success && response.data.product) {
            setProduct(response.data.product);
            setError(null);
          } else {
            setError(response.message || "Product not found.");
          }
        }
      } catch (err: any) {
        if (active) {
          setError(err.message || "An error occurred while loading product details.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      active = false;
    };
  }, [id]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getWhatsAppLink = () => {
    if (!product) return "#";
    const text = `Hello PC Infotech! 👋
I'm interested in purchasing/inquiring about this hardware:
━━━━━━━━━━━━━━━━━━━━
💻 Model: ${product.name}
🔢 Slug: ${product.slug}
💰 Price Indicator: ${formatPrice(product.price)}
━━━━━━━━━━━━━━━━━━━━
Please let me know availability and store pickup/fitting timings. Thanks!`;
    return `https://wa.me/9925435034?text=${encodeURIComponent(text)}`;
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

  if (error || !product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-slate-50 dark:bg-[#0b0f17] text-center px-4">
        <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-2">Product Not Found</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto">
          {error || "The hardware item you are looking for does not exist in our catalog."}
        </p>
        <Link
          href="/products"
          className="px-6 py-3 rounded-xl bg-brand-blue text-white font-bold text-xs"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  const brandName = product.brand?.name || "Brand";

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#0b0f17] min-h-screen">
      {/* Top Navigation Header */}
      <section className="py-6 bg-white dark:bg-[#080c12] border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link
            href="/products"
            className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-brand-blue dark:hover:text-brand-red transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Products</span>
          </Link>
          <span className="text-[10px] font-semibold text-slate-400">
            Model: {product.modelNumber}
          </span>
        </div>
      </section>

      {/* Main Details Panel */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Visual Showcase */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-8 rounded-[36px] border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 flex items-center justify-center aspect-square shadow-md">
              <img
                src={product.thumbnail?.url || product.images?.[0]?.url || "/image/hp_image.webp"}
                alt={product.name}
                className="max-h-64 object-contain"
              />
            </div>

            {/* Service & Support summary card */}
            <div className="glass-panel p-6 rounded-3xl border border-brand-blue/10 bg-brand-blue/5 dark:bg-brand-blue/10 flex items-start gap-4">
              <ShieldCheck className="w-6 h-6 text-brand-blue shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-white">PC Infotech Warranty Guard</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-normal font-semibold">
                  All printers and laptops purchased through PC Infotech are backed by **official brand warranties** ({product.warranty}) with local diagnostic support at our Surat laboratory.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Product Info */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Title Block */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 dark:text-brand-red">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{brandName} Authorized Hardware</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-3 pt-2">
                <span className="text-2xl font-black text-brand-blue dark:text-brand-red">
                  {formatPrice(product.price)}
                </span>
                <span className="text-xs px-2.5 py-1 bg-green-500/10 text-green-600 rounded-md font-bold uppercase tracking-wider">
                  In Stock - Store Pickup
                </span>
              </div>
            </div>

            <hr className="border-slate-200/50 dark:border-slate-800/50" />

            {/* Description */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-300 uppercase tracking-wider">
                Product Summary
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                {product.shortDescription}
              </p>
              {product.fullDescription && (
                <div 
                  className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed pt-2 font-medium"
                  dangerouslySetInnerHTML={{ __html: product.fullDescription }}
                />
              )}
            </div>

            {/* Bullet Features */}
            {product.features && product.features.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-300 uppercase tracking-wider">
                  Key Features
                </h3>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {product.features.map((feat, index) => (
                    <li key={index} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
                      <CheckCircle2 className="w-4.5 h-4.5 text-green-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Technical Specifications */}
            {product.specifications && product.specifications.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-300 uppercase tracking-wider">
                  Technical Specifications
                </h3>
                <div className="border border-slate-200 dark:border-slate-800/80 rounded-2xl overflow-hidden bg-white dark:bg-slate-900/30">
                  <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {product.specifications.map((spec) => (
                        <tr key={spec.key} className="hover:bg-slate-50 dark:hover:bg-slate-900/20 transition-colors">
                          <td className="px-6 py-4.5 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase w-1/3">
                            {spec.key}
                          </td>
                          <td className="px-6 py-4.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                            {spec.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* CTA Button Block */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href={getWhatsAppLink()}
                onClick={handleWhatsAppClick}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-4 bg-[#25d366] hover:bg-[#20ba5a] text-white font-bold rounded-2xl text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-lg shadow-green-500/10 cursor-pointer"
              >
                <ShoppingBag className="w-4.5 h-4.5" />
                <span>Enquire or Buy via WhatsApp</span>
              </a>
              <Link
                href="/contact"
                className="flex-1 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 font-bold rounded-2xl text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2"
              >
                <HelpCircle className="w-4.5 h-4.5" />
                <span>Contact Engineer</span>
              </Link>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
