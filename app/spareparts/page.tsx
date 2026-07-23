"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  Search, 
  Layers, 
  Printer, 
  Cpu, 
  Battery, 
  Zap, 
  Droplet, 
  CheckCircle2, 
  ExternalLink 
} from "lucide-react";
import { getWhatsAppLink as getGlobalWhatsAppLink } from "@/lib/constants/contact";

interface SparePart {
  id: string;
  name: string;
  brand: "HP" | "Canon";
  category: "printer" | "laptop" | "consumable";
  icon: React.ComponentType<{ className?: string }>;
  compatibility: string;
  desc: string;
  partNo: string;
}

const SPARE_PARTS: SparePart[] = [
  // Printer Spares
  {
    id: "hp-fuser-1020",
    name: "HP LaserJet 1020/M1005 Fuser Assembly",
    brand: "HP",
    category: "printer",
    icon: Printer,
    compatibility: "HP LaserJet 1020, 1018, M1005 MFP",
    desc: "Complete 220V fuser heating unit. Solves paper wrinkling, smudge prints, and fuser errors.",
    partNo: "RM1-0655-000",
  },
  {
    id: "canon-head-g2000",
    name: "Canon CA91 / CA92 Dual Printhead Set",
    brand: "Canon",
    category: "printer",
    icon: Droplet,
    compatibility: "Canon Pixma G1000, G2000, G3000, G4000 Series",
    desc: "Genuine replacement black and color printhead cartridges for high-resolution photo ink flow.",
    partNo: "BH-7 / CH-7",
  },
  {
    id: "hp-formatter-12a",
    name: "HP LaserJet M1005 Formatter Logic Board",
    brand: "HP",
    category: "printer",
    icon: Cpu,
    compatibility: "HP LaserJet M1005 MFP",
    desc: "Original logic board. Fixes USB connection failures and scanner engine lockups.",
    partNo: "CB397-60001",
  },
  {
    id: "canon-roller-lbp2900",
    name: "Canon LBP2900 pickup roller & separation pad",
    brand: "Canon",
    category: "printer",
    icon: Layers,
    compatibility: "Canon LBP2900, LBP3000, HP LaserJet 1020",
    desc: "High friction rubber roller and spring separation pad set. Solves double sheet feeding.",
    partNo: "RC1-2054-000",
  },
  // Laptop Spares
  {
    id: "hp-battery-jc04",
    name: "HP JC04 4-Cell Original Laptop Battery",
    brand: "HP",
    category: "laptop",
    icon: Battery,
    compatibility: "HP 15-BS, 15-BW, 17-BS, 250 G6 Series",
    desc: "14.8V 2800mAh original lithium battery. Restores laptop backup runtime to 4+ hours.",
    partNo: "919700-850",
  },
  {
    id: "hp-adapter-65w",
    name: "HP 65W Smart Blue-Pin Charger Adapter",
    brand: "HP",
    category: "laptop",
    icon: Zap,
    compatibility: "HP Pavilion 14, 15, Envy, ProBook series",
    desc: "19.5V 3.33A 4.5mm blue-pin charger with built-in surge protector.",
    partNo: "PPP009D",
  },
  {
    id: "laptop-ssd-nvme",
    name: "HP FX900 Pro 1TB NVMe PCIe 4.0 SSD",
    brand: "HP",
    category: "laptop",
    icon: Layers,
    compatibility: "All HP Laptops & Desktop Motherboards with M.2 slots",
    desc: "Ultra-fast SSD upgrade. Boosts boot speeds to under 8 seconds. Up to 7400 MB/s reads.",
    partNo: "57S13AA",
  },
  // Toners & Consumables
  {
    id: "hp-toner-12a",
    name: "HP 12A Black Original LaserJet Toner",
    brand: "HP",
    category: "consumable",
    icon: Printer,
    compatibility: "HP LaserJet 1010, 1020, M1005, Canon LBP2900",
    desc: "Classic LaserJet toner cartridge yielding up to 2,000 sharp black pages.",
    partNo: "Q2612A",
  },
  {
    id: "canon-ink-gi790",
    name: "Canon GI-790 Genuine Ink Bottle Pack (CMYK)",
    brand: "Canon",
    category: "consumable",
    icon: Droplet,
    compatibility: "Canon Pixma G1010, G2010, G3010, G4010 Series",
    desc: "Set of 4 original ink bottles (Cyan, Magenta, Yellow, Black). Non-clogging formula.",
    partNo: "GI-790 Cyan/Magenta/Yellow/Black",
  },
];

export default function SparePartsPage() {
  const [filter, setFilter] = useState<"all" | "printer" | "laptop" | "consumable">("all");
  const [search, setSearch] = useState("");

  const filteredParts = SPARE_PARTS.filter((part) => {
    const matchesCategory = filter === "all" || part.category === filter;
    const matchesSearch = 
      part.name.toLowerCase().includes(search.toLowerCase()) ||
      part.compatibility.toLowerCase().includes(search.toLowerCase()) ||
      part.partNo.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getWhatsAppLink = (part: SparePart) => {
    const text = `Hello PC Infotech! 👋
I'm interested in purchasing this original spare part:
━━━━━━━━━━━━━━━━━━━━
📦 Part Name: ${part.name}
🔢 Part No: ${part.partNo}
🏷️ Brand: ${part.brand}
🔧 Compatibility: ${part.compatibility}
━━━━━━━━━━━━━━━━━━━━
Please let me know the pricing and delivery details. Thank you!`;
    return getGlobalWhatsAppLink(text);
  };

  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#0b0f17] min-h-screen">
      {/* Hero Header */}
      <section className="relative py-16 bg-white dark:bg-[#080c12] border-b border-slate-200/50 dark:border-slate-800/50 overflow-hidden">
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-64 h-64 bg-brand-blue/5 rounded-full filter blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-blue/10 text-brand-blue dark:bg-brand-red/10 dark:text-brand-red mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>100% Original HP & Canon Spares</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Genuine Spare Parts & Toners
          </h1>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            Order authentic replacement printheads, fuser rollers, formatter boards, laptop chargers, batteries, and ink bottles. Express delivery and professional fitment service across Surat.
          </p>
        </div>
      </section>

      {/* Catalog Section */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 p-1.5 bg-slate-200/60 dark:bg-slate-900/60 rounded-2xl w-full md:w-auto">
            {(["all", "printer", "laptop", "consumable"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  filter === cat
                    ? "bg-brand-blue text-white shadow-md dark:bg-brand-red"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                {cat === "all" ? "All Spares" : `${cat} Parts`}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by part no, model..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:border-brand-blue dark:focus:border-brand-red focus:ring-1 focus:ring-brand-blue dark:focus:ring-brand-red"
            />
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredParts.map((part) => {
              const Icon = part.icon;
              return (
                <motion.div
                  key={part.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 bg-white dark:bg-slate-900/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Header: Icon + Brand Badge */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-slate-50 dark:bg-slate-800/80 text-brand-blue dark:text-brand-red rounded-xl border border-slate-100 dark:border-slate-800">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                          part.brand === "HP"
                            ? "bg-sky-500/10 text-sky-600 dark:text-sky-400"
                            : "bg-red-500/10 text-red-600 dark:text-red-400"
                        }`}
                      >
                        {part.brand} Genuine
                      </span>
                    </div>

                    {/* Part Info */}
                    <h3 className="text-base font-extrabold text-slate-800 dark:text-white line-clamp-1">
                      {part.name}
                    </h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-bold mt-1">
                      Part No: {part.partNo}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                      {part.desc}
                    </p>

                    {/* Compatibility */}
                    <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-950/60 rounded-xl border border-slate-100 dark:border-slate-800/80">
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">
                        Compatible Devices:
                      </span>
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        {part.compatibility}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 pt-4 border-t border-slate-200/40 dark:border-slate-800/40 flex items-center justify-between gap-4">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-slate-400 uppercase font-semibold">Surat Store Status</span>
                      <div className="flex items-center gap-1 mt-0.5 text-xs font-bold text-green-500">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>In Stock</span>
                      </div>
                    </div>
                    
                    <a
                      href={getWhatsAppLink(part)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-[#25d366] text-white hover:bg-[#20ba5a] text-xs font-black shadow-md flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                    >
                      <span>Enquire / Buy</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredParts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-slate-500 dark:text-slate-400 font-semibold text-sm">
              No matching spare parts found. We stock 5,000+ HP & Canon spares.
            </p>
            <a
              href={getGlobalWhatsAppLink("Hi PC Infotech, I'm looking for an unlisted HP/Canon spare part. Please guide me.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-xs font-bold text-brand-blue dark:text-brand-red hover:underline"
            >
              Ask our Engineer on WhatsApp
            </a>
          </div>
        )}
      </section>
    </div>
  );
}
