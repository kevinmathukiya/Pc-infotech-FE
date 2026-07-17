"use client";

import React from "react";
import { motion } from "framer-motion";
import { Laptop, Printer, Cpu, Settings, RefreshCw } from "lucide-react";

export default function TechIllustration() {
  return (
    <div className="relative w-full max-w-lg aspect-square flex items-center justify-center p-4">
      {/* Glow behind the illustration */}
      <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/15 to-brand-red/15 rounded-full filter blur-3xl opacity-75 animate-pulse" />

      {/* Decorative spinning background blueprint grid */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute w-[90%] h-[90%] opacity-20 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #1b4965 1px, transparent 1px)",
          backgroundSize: "20px 20px",
          borderRadius: "100%",
          border: "1px dashed rgba(27, 73, 101, 0.3)",
        }}
      />

      {/* Concentric diagnostic rings */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute w-[80%] h-[80%] rounded-full border border-dashed border-brand-red/20 opacity-30 pointer-events-none"
      />

      <div className="relative w-full h-full flex flex-col justify-around items-center">
        
        {/* Top: Glowing Laptop PC with diagnostic circuit lines */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative group cursor-pointer"
        >
          {/* Laptop ambient glow */}
          <div className="absolute -inset-4 bg-brand-blue/10 rounded-2xl filter blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <motion.div
            whileHover={{ scale: 1.05, rotate: 1 }}
            className="bg-white/80 dark:bg-slate-900/90 backdrop-blur border border-brand-blue/20 dark:border-slate-800/80 rounded-3xl p-6 shadow-xl flex items-center gap-6"
          >
            <div className="relative p-4 bg-brand-blue/10 dark:bg-brand-blue/20 rounded-2xl text-brand-blue">
              <Laptop className="w-12 h-12" />
              {/* Spinning gear inside the screen */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="absolute top-2 right-2 text-brand-red"
              >
                <Settings className="w-4 h-4" />
              </motion.div>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[10px] font-black tracking-widest text-emerald-500 uppercase">Logic Board Active</span>
              </div>
              <h4 className="text-base font-extrabold text-slate-900 dark:text-white">Laptop & PC Diagnostics</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Chip-level motherboard repair & upgrades</p>
            </div>
          </motion.div>

          {/* Connected floating circuit node */}
          <motion.div 
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-12 top-1/2 -translate-y-1/2 p-2 bg-brand-blue text-white rounded-full shadow-lg"
          >
            <Cpu className="w-4 h-4" />
          </motion.div>
        </motion.div>

        {/* Center line with moving pulse */}
        <div className="h-16 w-[2px] bg-gradient-to-b from-brand-blue/50 via-brand-red/50 to-brand-blue/50 relative">
          <motion.div
            animate={{ y: [0, 64, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-[-3px] w-2 h-2 rounded-full bg-brand-red shadow-[0_0_8px_#f25c54]"
          />
        </div>

        {/* Bottom: Glowing Laser Jet Printer with feeding paper animation */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative group cursor-pointer"
        >
          {/* Printer ambient glow */}
          <div className="absolute -inset-4 bg-brand-red/10 rounded-2xl filter blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />

          <motion.div
            whileHover={{ scale: 1.05, rotate: -1 }}
            className="bg-white/80 dark:bg-slate-900/90 backdrop-blur border border-brand-red/20 dark:border-slate-800/80 rounded-3xl p-6 shadow-xl flex items-center gap-6"
          >
            <div className="relative p-4 bg-brand-red/10 dark:bg-brand-red/20 rounded-2xl text-brand-red">
              <Printer className="w-12 h-12" />
              
              {/* Animated paper coming out of printer */}
              <motion.div 
                animate={{ y: [-2, 4, -2] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-6 h-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-sm"
              />
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-brand-red animate-pulse" />
                <span className="text-[10px] font-black tracking-widest text-brand-red uppercase">Printhead Calibrated</span>
              </div>
              <h4 className="text-base font-extrabold text-slate-900 dark:text-white">Printer & Copier Fix</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Head cleaning, fuser reset & maintenance</p>
            </div>
          </motion.div>

          {/* Connected floating node */}
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -right-12 top-1/2 -translate-y-1/2 p-2 bg-brand-red text-white rounded-full shadow-lg"
          >
            <RefreshCw className="w-4 h-4 animate-spin-slow" />
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
}
