"use client";

import React from "react";
import { motion } from "framer-motion";
import { Laptop, Printer, Cpu, Wrench, Settings, HardDrive, Shield } from "lucide-react";

interface Particle {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  size: number;
  top: string;
  left: string;
  duration: number;
  delay: number;
  colorClass: string;
}

const particles: Particle[] = [
  { icon: Laptop,    size: 40, top: "12%", left: "8%",   duration: 18, delay: 0,   colorClass: "text-brand-blue/15 dark:text-brand-blue/20" },
  { icon: Printer,   size: 48, top: "25%", left: "82%",  duration: 22, delay: 1.5, colorClass: "text-brand-red/15 dark:text-brand-red/20"  },
  { icon: Cpu,       size: 32, top: "72%", left: "15%",  duration: 16, delay: 3,   colorClass: "text-brand-blue/15 dark:text-brand-blue/25" },
  { icon: Wrench,    size: 28, top: "60%", left: "78%",  duration: 20, delay: 0.5, colorClass: "text-brand-red/15 dark:text-brand-red/20"  },
  { icon: Settings,  size: 36, top: "82%", left: "45%",  duration: 24, delay: 2,   colorClass: "text-brand-blue/10 dark:text-brand-blue/15" },
  { icon: HardDrive, size: 30, top: "18%", left: "55%",  duration: 20, delay: 4,   colorClass: "text-brand-red/10 dark:text-brand-red/15"  },
  { icon: Shield,    size: 26, top: "45%", left: "92%",  duration: 14, delay: 1,   colorClass: "text-brand-blue/15 dark:text-brand-blue/20" },
];

export default function TechBackgroundParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p, index) => {
        const Icon = p.icon;
        return (
          <motion.div
            key={index}
            className="absolute"
            style={{
              top: p.top,
              left: p.left,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Icon 
              className={`${p.colorClass} filter drop-shadow-[0_0_8px_rgba(27,73,101,0.05)]`}
              style={{ width: p.size, height: p.size }}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
