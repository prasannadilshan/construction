"use client";

import { useState } from "react";
import Image from "next/image";

interface GalleryImage {
  url: string;
  alt: string;
  caption: string;
}

export function ProjectGallery({ images }: { images: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) return null;

  const current = images[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="max-w-3xl space-y-4">
      <div className="group relative aspect-[16/10] max-h-[380px] w-full overflow-hidden bg-black border border-[#CBD5E1]">
        <Image
          key={current.url}
          src={current.url}
          alt={current.alt}
          fill
          quality={65}
          sizes="(max-width: 1024px) 92vw, 720px"
          className="object-cover saturate-[0.85] contrast-[1.04] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#CBD5E1] pt-4">
        <p className="text-sm text-[#475569]">
          <span className="font-mono text-xs text-[#1D4ED8] font-semibold mr-2">
            0{activeIndex + 1} / 0{images.length}
          </span>
          {current.caption}
        </p>

        {images.length > 1 && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous gallery image"
              className="px-4 py-2 border border-black bg-white text-xs uppercase tracking-[0.14em] font-semibold text-black hover:bg-[#EFF6FF] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next gallery image"
              className="px-4 py-2 border border-black bg-white text-xs uppercase tracking-[0.14em] font-semibold text-black hover:bg-[#EFF6FF] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
