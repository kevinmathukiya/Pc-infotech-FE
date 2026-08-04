import React, { useState, useRef, MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ImageZoomProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  zoomScale?: number;
}

export default function ImageZoom({
  src,
  alt,
  className = "",
  containerClassName = "",
  zoomScale = 2.0,
}: ImageZoomProps) {
  const [showZoom, setShowZoom] = useState(false);
  const [naturalSize, setNaturalSize] = useState({ width: 0, height: 0 });
  const [lensStyle, setLensStyle] = useState<React.CSSProperties>({});
  const [zoomImgStyle, setZoomImgStyle] = useState<React.CSSProperties>({});
  const containerRef = useRef<HTMLDivElement>(null);

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    setNaturalSize({
      width: img.naturalWidth || 0,
      height: img.naturalHeight || 0,
    });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    if (!containerRef.current || !naturalSize.width || !naturalSize.height) return;

    const container = containerRef.current;
    const rect = container.getBoundingClientRect();

    // Mouse coordinates relative to the container viewport
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const W = rect.width;
    const H = rect.height;

    // Cap the zoom size based on zoomScale to prevent excessive zoom on large images,
    // while ensuring we still get at least 1.6x zoom.
    const targetW = Math.min(naturalSize.width, W * zoomScale);
    const targetH = Math.min(naturalSize.height, H * zoomScale);
    const zoomW = Math.max(W * 1.6, targetW);
    const zoomH = Math.max(H * 1.6, targetH);

    const overflowX = zoomW - W;
    const overflowY = zoomH - H;

    // Calculate lens dimensions dynamically based on resolution ratio
    const lensW = (W / zoomW) * W;
    const lensH = (H / zoomH) * H;

    // Position of the lens (centered around cursor)
    let left = x - lensW / 2;
    let top = y - lensH / 2;

    // Constrain lens inside container boundaries
    if (left < 0) left = 0;
    else if (left > W - lensW) left = W - lensW;

    if (top < 0) top = 0;
    else if (top > H - lensH) top = H - lensH;

    // Calculate scroll percentages (0 to 1)
    const px = W - lensW > 0 ? left / (W - lensW) : 0;
    const py = H - lensH > 0 ? top / (H - lensH) : 0;

    setLensStyle({
      left: `${left}px`,
      top: `${top}px`,
      width: `${lensW}px`,
      height: `${lensH}px`,
    });

    setZoomImgStyle({
      width: `${zoomW}px`,
      height: `${zoomH}px`,
      transform: `translate3d(${-px * overflowX}px, ${-py * overflowY}px, 0)`,
    });
  };

  const handleMouseEnter = () => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    setShowZoom(true);
  };

  const handleMouseLeave = () => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    setShowZoom(false);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative cursor-crosshair select-none ${containerClassName}`}
    >
      {/* Inner Image Viewer with transition support */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence mode="sync">
          <motion.img
            key={src}
            src={src}
            alt={alt}
            onLoad={handleImageLoad}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={`absolute inset-0 w-full h-full object-contain pointer-events-none ${className}`}
          />
        </AnimatePresence>
      </div>

      {/* Glassmorphic Magnifying Lens Overlay (Hidden on Mobile) */}
      {showZoom && (
        <div
          style={lensStyle}
          className="absolute pointer-events-none bg-brand-blue/10 dark:bg-brand-red/10 border border-brand-blue/30 dark:border-brand-red/35 shadow-[0_0_15px_rgba(59,126,161,0.15)] rounded-2xl z-20 hidden lg:block"
        />
      )}

      {/* Floating Zoom Window Preview (Hidden on Mobile) */}
      <AnimatePresence>
        {showZoom && naturalSize.width > 0 && (
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 15 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute left-[calc(100%+2rem)] top-0 w-full h-full border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#070b12] shadow-2xl shadow-slate-900/10 dark:shadow-black/60 rounded-[32px] overflow-hidden z-50 hidden lg:block"
          >
            <img
              src={src}
              alt={alt}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                maxWidth: "none",
                maxHeight: "none",
                objectFit: "contain",
                imageRendering: "-webkit-optimize-contrast",
                willChange: "transform",
                ...zoomImgStyle,
              }}
              className="pointer-events-none"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
