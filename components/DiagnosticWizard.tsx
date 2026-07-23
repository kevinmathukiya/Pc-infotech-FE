"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  Wrench, 
  Clock, 
  FileText, 
  Send, 
  Sparkles,
  Laptop,
  Camera,
  Printer,
  Settings,
  Monitor,
  Video
} from "lucide-react";
import { getWhatsAppLink } from "@/lib/constants/contact";

interface DiagnosticState {
  brand: string;
  device: string;
  issue: string;
}

const BRANDS = [
  { id: "hp", name: "HP", icon: Laptop },
  { id: "canon", name: "Canon", icon: Camera },
];

const DEVICES = [
  { id: "laser-printer", name: "LaserJet Printer", icon: Printer },
  { id: "ink-printer", name: "InkTank / Photo Printer", icon: Printer },
  { id: "laptop", name: "Laptop", icon: Laptop },
  { id: "desktop", name: "Desktop PC", icon: Monitor },
];

const ISSUES: Record<string, { name: string; desc: string; time: string; cause: string }[]> = {
  "laser-printer": [
    { name: "Paper Jam / Feed Issue", desc: "Paper getting stuck in rollers, clicking noise, multi-sheet feeding.", time: "Same Day (1-3 hours)", cause: "Worn out pickup roller or separation pad." },
    { name: "Faded Print / White Lines", desc: "Print is very light, missing colors, streaks across pages.", time: "1-2 hours", cause: "Low toner powder, drum damage or laser scanner dirt." },
    { name: "Not Powering On / Error Codes", desc: "Printer is completely dead, shows red warning light or numeric error code.", time: "1-2 days", cause: "Formatter card issue, power supply board failure." },
  ],
  "ink-printer": [
    { name: "Faded Print / Colors Missing", desc: "Missing yellow/cyan/magenta lines in nozzle check, blank pages.", time: "2-4 hours", cause: "Air in ink tubes, clogged printhead or dried cartridges." },
    { name: "Paper Feed / Roller Error", desc: "Flashing amber lights, paper won't feed down, paper jam error.", time: "Same Day", cause: "Foreign object in paper tray or paper sensor spring dislodged." },
    { name: "Service Required / Ink Pad Full", desc: "Printer shows 'Ink pad at end of service life' error and locks up.", time: "2 hours", cause: "Waste ink pad absorber full. Needs reset and pad wash." },
  ],
  laptop: [
    { name: "Slow System / Boot Issue", desc: "Taking forever to turn on, freezing, blue screen errors.", time: "2-4 hours", cause: "HDD health failure. Recommended upgrade to high-speed NVMe SSD." },
    { name: "Hinge Broken / Screen Damaged", desc: "Top lid separation, crack in outer body, display lines.", time: "1-2 days", cause: "Plastic hinge anchors broken, cracked display panel." },
    { name: "Laptop Battery / Heating", desc: "Battery drains in minutes, laptop shuts down unexpectedly, hot keyboard.", time: "Same Day", cause: "Degraded lithium cell, dust clogged fan, dry thermal paste." },
  ],
  desktop: [
    { name: "No Power / Blue Screen", desc: "CPU fan turns on but no display, infinite loading loops.", time: "3-5 hours", cause: "RAM oxide, faulty SMPS power supply unit, corrupted operating system." },
    { name: "System Upgrade / Antivirus", desc: "Installing Windows 11, data backup, malware cleaning.", time: "2-3 hours", cause: "Outdated software patches or viral files running in background." },
  ],
};

export default function DiagnosticWizard() {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState<DiagnosticState>({
    brand: "",
    device: "",
    issue: "",
  });

  const handleSelectBrand = (brand: string) => {
    setSelections({ ...selections, brand, device: "", issue: "" });
    setStep(2);
  };

  const handleSelectDevice = (device: string) => {
    setSelections({ ...selections, device, issue: "" });
    setStep(3);
  };

  const handleSelectIssue = (issueName: string) => {
    setSelections({ ...selections, issue: issueName });
    setStep(4);
  };

  const handleGoBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const resetWizard = () => {
    setSelections({ brand: "", device: "", issue: "" });
    setStep(1);
  };

  // Find detailed issue info
  const selectedDeviceIssues = ISSUES[selections.device] || [];
  const selectedIssueDetails = selectedDeviceIssues.find((i) => i.name === selections.issue) || {
    name: selections.issue,
    desc: "Diagnostic assessment ready for our service technician.",
    time: "Same Day (Typically 2-4 hours)",
    cause: "Needs inspection by PC Infotech engineers.",
  };

  const getDiagnosticWhatsAppLink = () => {
    const text = `Hello PC Infotech! 👋
I have used your Interactive Diagnostic Tool. Here are my details:
━━━━━━━━━━━━━━━━━━━━
💻 Brand: ${selections.brand.toUpperCase()}
🔌 Device: ${DEVICES.find((d) => d.id === selections.device)?.name || selections.device}
⚠️ Issue: ${selections.issue}
━━━━━━━━━━━━━━━━━━━━
Please schedule a diagnostic and repair check-up for me. Thanks!`;
    return getWhatsAppLink(text);
  };

  return (
    <section id="diagnostic" className="py-20 bg-slate-50 dark:bg-[#0b0f17] relative">
      <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[size:32px_32px] dark:bg-grid-slate-100/[0.02]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-red/10 text-brand-red mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Troubleshooting</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Smart Repair Diagnostic Tool
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Select your device brand and symptoms below to get an instant diagnosis and booking template.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-10 max-w-md mx-auto">
          <div className="flex justify-between items-center text-xs font-semibold text-slate-400 dark:text-slate-500 mb-2">
            <span>Select Brand</span>
            <span>Device Type</span>
            <span>Symptoms</span>
            <span>Report</span>
          </div>
          <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-brand-blue to-brand-red"
              initial={{ width: "25%" }}
              animate={{
                width: `${step * 25}%`,
              }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Wizard Panel */}
        <div className="glass-panel border border-slate-200/50 dark:border-slate-800/50 bg-white/80 dark:bg-slate-900/80 rounded-3xl p-6 sm:p-10 shadow-xl overflow-hidden min-h-[380px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {/* STEP 1: BRAND SELECTION */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 text-center sm:text-left flex items-center gap-2">
                  <span className="flex items-center justify-center w-7 h-7 rounded-full bg-brand-blue text-white text-xs">1</span>
                  Select your device brand:
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {BRANDS.map((b) => {
                    const Icon = b.icon;
                    return (
                      <button
                        key={b.id}
                        onClick={() => handleSelectBrand(b.name)}
                        className={`flex flex-col items-center justify-center p-6 rounded-2xl border transition-all duration-300 ${
                          selections.brand === b.name
                            ? "border-brand-red bg-brand-red/5 scale-102 font-bold"
                            : "border-slate-200 dark:border-slate-800 hover:border-brand-blue hover:bg-slate-50 dark:hover:bg-slate-800/30"
                        }`}
                      >
                        <Icon className="w-8 h-8 text-brand-blue dark:text-brand-red mb-3" />
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{b.name}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 2: DEVICE SELECTION */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                  <span className="flex items-center justify-center w-7 h-7 rounded-full bg-brand-blue text-white text-xs">2</span>
                  What type of device requires service?
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {DEVICES.map((d) => {
                    const Icon = d.icon;
                    return (
                      <button
                        key={d.id}
                        onClick={() => handleSelectDevice(d.id)}
                        className={`flex items-center gap-4 p-5 rounded-2xl border text-left transition-all duration-300 ${
                          selections.device === d.id
                            ? "border-brand-red bg-brand-red/5 font-bold"
                            : "border-slate-200 dark:border-slate-800 hover:border-brand-blue hover:bg-slate-50 dark:hover:bg-slate-800/30"
                        }`}
                      >
                        <Icon className="w-6 h-6 text-brand-blue dark:text-brand-red shrink-0" />
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{d.name}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 3: SYMPTOMS SELECTION */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                  <span className="flex items-center justify-center w-7 h-7 rounded-full bg-brand-blue text-white text-xs">3</span>
                  Select the main symptom or issue:
                </h3>
                <div className="flex flex-col gap-3">
                  {selectedDeviceIssues.map((issue) => (
                    <button
                      key={issue.name}
                      onClick={() => handleSelectIssue(issue.name)}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-2xl border text-left transition-all duration-300 border-slate-200 dark:border-slate-800 hover:border-brand-blue hover:bg-slate-50 dark:hover:bg-slate-800/30 group"
                    >
                      <div className="max-w-xl pr-4">
                        <span className="text-base font-bold text-slate-700 dark:text-slate-200 block group-hover:text-brand-blue dark:group-hover:text-brand-red transition-colors">
                          {issue.name}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 block">
                          {issue.desc}
                        </span>
                      </div>
                      <div className="mt-3 sm:mt-0 flex items-center gap-2 shrink-0 self-start sm:self-center">
                        <span className="text-xs px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-semibold rounded-md border border-slate-200/50 dark:border-slate-700/50">
                          {issue.time}
                        </span>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  ))}
                  {/* Default fallback option if issues list is empty or custom needed */}
                  <button
                    onClick={() => handleSelectIssue("Other Unlisted Failure")}
                    className="flex items-center justify-between p-5 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-left hover:border-brand-blue hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all group"
                  >
                    <div>
                      <span className="text-base font-bold text-slate-600 dark:text-slate-300">My issue is not listed here</span>
                      <span className="text-xs text-slate-400 block mt-0.5">Let us perform a manual physical inspection at our store.</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: DIAGNOSTIC REPORT */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                <div className="text-center max-w-lg mx-auto mb-6">
                  <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center mx-auto mb-3">
                    <Check className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-white">Diagnostic Report Ready</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Based on your inputs, we have structured a repair estimation report.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 bg-slate-100/50 dark:bg-slate-950/40 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 mb-6">
                  <div className="flex flex-col gap-3">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Device details</span>
                    <div>
                      <span className="text-xs text-slate-500 block">Brand / Make</span>
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{selections.brand}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Device Category</span>
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
                        {DEVICES.find((d) => d.id === selections.device)?.name || selections.device}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Reported Failure</span>
                      <span className="text-sm font-bold text-brand-red">{selections.issue}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 border-t sm:border-t-0 sm:border-l border-slate-200/80 dark:border-slate-800/80 pt-3 sm:pt-0 sm:pl-5">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Store diagnosis</span>
                    <div className="flex items-start gap-2">
                      <Wrench className="w-4 h-4 text-brand-blue mt-0.5 shrink-0" />
                      <div>
                        <span className="text-xs text-slate-500 block">Probable Cause</span>
                        <span className="text-xs text-slate-700 dark:text-slate-300 leading-normal">{selectedIssueDetails.cause}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-brand-blue mt-0.5 shrink-0" />
                      <div>
                        <span className="text-xs text-slate-500 block">Est. Repair Time</span>
                        <span className="text-xs font-semibold text-green-600 dark:text-green-400">{selectedIssueDetails.time}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <FileText className="w-4 h-4 text-brand-blue mt-0.5 shrink-0" />
                      <div>
                        <span className="text-xs text-slate-500 block">Diagnostic Fee</span>
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">FREE (with store repair)</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={resetWizard}
                    className="flex-1 py-3.5 border border-slate-300 dark:border-slate-800 rounded-xl font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm text-center"
                  >
                    Reset & Restart
                  </button>
                  <a
                    href={getDiagnosticWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3.5 rounded-xl bg-[#25d366] text-white font-bold hover:bg-[#20ba5a] transition-all text-sm flex items-center justify-center gap-2 shadow-lg shadow-green-500/10"
                  >
                    <Send className="w-4 h-4" />
                    <span>Book on WhatsApp</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Nav Controls */}
          {step > 1 && step < 4 && (
            <div className="mt-8 pt-4 border-t border-slate-200/50 dark:border-slate-800/50 flex justify-between">
              <button
                onClick={handleGoBack}
                className="flex items-center gap-1.5 py-2 px-4 rounded-xl border border-slate-300 dark:border-slate-800 font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/30 text-sm transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <span className="text-xs text-slate-400 dark:text-slate-500 self-center">
                Step {step} of 3
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
