"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface PackageGalleryClientProps {
  images: string[];
  altBase: string;
}

export function PackageGalleryClient({ images, altBase }: PackageGalleryClientProps) {
  const uniqueImages = Array.from(new Set(images.filter(Boolean)));
  const [selected, setSelected] = useState(0);

  if (uniqueImages.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-navy-900 shadow-md">
        <Image
          src={uniqueImages[selected] ?? uniqueImages[0]}
          alt={`${altBase} — image ${selected + 1}`}
          fill
          className="object-cover"
          priority
        />
      </div>
      {uniqueImages.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {uniqueImages.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setSelected(idx)}
              className={cn(
                "relative h-20 w-32 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer",
                selected === idx
                  ? "border-orange-500 ring-2 ring-orange-200"
                  : "border-transparent opacity-75 hover:opacity-100"
              )}
              aria-label={`View photo ${idx + 1}`}
            >
              <Image src={src} alt={`${altBase} thumbnail ${idx + 1}`} fill className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
