import React from "react";

interface LogoProps {
  className?: string;
  showText?: boolean;
  textSize?: string;
}

export default function Logo({ className = "h-10 w-auto", showText = true, textSize = "text-xl" }: LogoProps) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <img
        src="/image/pc_logo.png"
        alt="PC Infotech Logo"
        className={`${className} object-contain`}
      />
      {showText && (
        <span className={`font-extrabold tracking-tight ${textSize}`}>
          <span className="text-brand-blue dark:text-slate-100">PC </span>
          <span className="text-brand-red">Infotech</span>
        </span>
      )}
    </div>
  );
}
