"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { GalleryImage } from "@/lib/types";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | GalleryImage["category"]> = [
  "All",
  "Darjeeling",
  "Sikkim",
  "Nepal",
  "Bhutan",
  "Experiences",
];

interface GalleryGridClientProps {
  images: GalleryImage[];
}

export function GalleryGridClient({ images }: GalleryGridClientProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleImages =
    activeCategory === "All"
      ? images
      : images.filter((img) => img.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleImages.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleImages.length) % visibleImages.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, visibleImages.length]);

  const currentImage = lightboxIndex !== null ? visibleImages[lightboxIndex] : null;

  return (
    <div className="space-y-8">
      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => {
              setActiveCategory(category);
              setLightboxIndex(null);
            }}
            className={cn(
              "px-5 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer",
              activeCategory === category
                ? "bg-orange-500 text-white shadow-sm"
                : "bg-navy-50 text-navy-900 border border-border-soft hover:border-orange-400"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Image Grid */}
      {visibleImages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border-soft p-12 text-center text-muted">
          No photos in this category yet. Admins can upload new images from the Admin Dashboard.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleImages.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative overflow-hidden rounded-2xl bg-navy-950 aspect-[16/10] text-left shadow-xs hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-orange-400/50 cursor-pointer"
            >
              <Image
                src={img.image_url}
                alt={img.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-3.5 right-3.5 h-9 w-9 rounded-full bg-white/90 text-navy-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                <Expand className="w-4 h-4" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="inline-block rounded-full bg-orange-500 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  {img.category}
                </span>
                <h3 className="text-base font-bold leading-snug">{img.title}</h3>
                {img.caption && (
                  <p className="text-xs text-white/80 mt-0.5 line-clamp-1">{img.caption}</p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {currentImage && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentImage.title}
          className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close image preview"
            className="absolute top-4 right-4 h-11 w-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {visibleImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + visibleImages.length) % visibleImages.length);
                }}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 h-11 w-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % visibleImages.length);
                }}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 h-11 w-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            className="max-w-5xl w-full space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-black">
              <Image
                src={currentImage.image_url}
                alt={currentImage.title}
                fill
                className="object-contain"
              />
            </div>
            <div className="text-center text-white px-2">
              <span className="inline-block rounded-full bg-orange-500 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider mb-1">
                {currentImage.category}
              </span>
              <h4 className="text-lg font-bold">{currentImage.title}</h4>
              {currentImage.caption && (
                <p className="text-sm text-white/75 mt-1">{currentImage.caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
