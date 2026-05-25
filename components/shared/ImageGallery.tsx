"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageGalleryProps {
  images: string[];
  alt?: string;
  className?: string;
}

export function ImageGallery({ images, alt = "Gallery image", className }: ImageGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!images.length) return null;

  return (
    <>
      <div className={cn("grid grid-cols-2 gap-3 md:grid-cols-3", className)}>
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setLightboxIndex(i)}
            className={cn(
              "relative aspect-[4/3] overflow-hidden rounded-lg",
              i === 0 && "col-span-2 row-span-2 md:col-span-1 md:row-span-1"
            )}
          >
            <Image src={src} alt={`${alt} ${i + 1}`} fill className="object-cover transition-transform hover:scale-105" sizes="(max-width: 768px) 50vw, 33vw" />
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-4 top-4 text-white hover:text-cream"
            aria-label="Close"
          >
            <X className="h-8 w-8" />
          </button>
          <button
            type="button"
            onClick={() => setLightboxIndex((lightboxIndex - 1 + images.length) % images.length)}
            className="absolute left-4 text-white hover:text-cream"
            aria-label="Previous"
          >
            <ChevronLeft className="h-10 w-10" />
          </button>
          <div className="relative h-[70vh] w-[90vw] max-w-5xl">
            <Image
              src={images[lightboxIndex]}
              alt={`${alt} ${lightboxIndex + 1}`}
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>
          <button
            type="button"
            onClick={() => setLightboxIndex((lightboxIndex + 1) % images.length)}
            className="absolute right-4 text-white hover:text-cream"
            aria-label="Next"
          >
            <ChevronRight className="h-10 w-10" />
          </button>
        </div>
      )}
    </>
  );
}
