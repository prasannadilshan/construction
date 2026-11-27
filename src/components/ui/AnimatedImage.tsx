"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface AnimatedImageProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  containerClassName?: string;
  aspectClassName?: string;
  darkBorder?: boolean;
  caption?: string;
}

export function AnimatedImage({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
  containerClassName = "",
  aspectClassName = "aspect-[16/10]",
  darkBorder = false,
  caption,
}: AnimatedImageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(priority);

  useEffect(() => {
    if (priority) return;
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [priority]);

  return (
    <div
      ref={containerRef}
      className={`group overflow-hidden border transition-all duration-700 ease-out ${
        darkBorder
          ? "border-[#1E3A5F] bg-black"
          : "border-[#CBD5E1] bg-[#EFF6FF]"
      } ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-3"
      } ${containerClassName}`}
    >
      <div className={`relative w-full overflow-hidden ${aspectClassName}`}>
        <Image
          src={src}
          alt={alt}
          fill
          quality={65}
          priority={priority}
          sizes={sizes}
          className={`object-cover saturate-[0.82] contrast-[1.04] transition-transform duration-700 ease-out ${
            isVisible ? "scale-100" : "scale-[1.05]"
          } group-hover:scale-[1.04] ${className}`}
        />
      </div>
      {caption && (
        <div
          className={`px-3.5 py-2 border-t text-[11px] uppercase tracking-[0.14em] flex items-center justify-between gap-2 ${
            darkBorder
              ? "border-[#1E3A5F] bg-[#090B10] text-[#E2E8F0]"
              : "border-[#CBD5E1] bg-white text-[#090B0F]"
          }`}
        >
          <span className="truncate">{caption}</span>
          <span
            className="w-2 h-2 bg-[#1D4ED8] shrink-0 transition-transform duration-300 group-hover:scale-125"
            aria-hidden="true"
          />
        </div>
      )}
    </div>
  );
}
