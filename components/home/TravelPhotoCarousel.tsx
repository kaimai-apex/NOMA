"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TRAVEL_GALLERY } from "@/lib/gallery";

export function TravelPhotoCarousel() {
  const photos = TRAVEL_GALLERY;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const hasPhotos = photos.length > 0;

  const goTo = useCallback(
    (next: number) => {
      if (!hasPhotos) return;
      setIndex((next + photos.length) % photos.length);
    },
    [hasPhotos, photos.length]
  );

  useEffect(() => {
    if (!hasPhotos || photos.length < 2 || paused) return;
    const timer = window.setInterval(() => goTo(index + 1), 11000);
    return () => window.clearInterval(timer);
  }, [goTo, hasPhotos, index, photos.length, paused]);

  if (!hasPhotos) {
    return (
      <div className="overflow-hidden rounded-2xl border border-dashed border-charcoal/15 bg-cream/60">
        <div className="flex min-h-[420px] items-center justify-center px-6 text-center md:min-h-[520px]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-earth">
              From the trail
            </p>
            <p className="mt-2 font-serif text-xl font-bold text-charcoal md:text-2xl">
              Travel photos coming soon
            </p>
          </div>
        </div>
      </div>
    );
  }

  const active = photos[index];

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="mb-4 flex items-end justify-between gap-4">
        <p className="text-sm tabular-nums text-slate">
          {index + 1} / {photos.length}
        </p>
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="text-sm font-semibold text-forest hover:text-earth"
        >
          {showAll ? "Hide gallery" : `View all ${photos.length} photos →`}
        </button>
      </div>

      {!showAll && (
        <div className="group relative overflow-hidden rounded-2xl border border-white/50 bg-white/60 shadow-lg backdrop-blur-xl">
          <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(240px,0.55fr)] md:items-stretch">
            <div className="relative aspect-[3/4] min-h-[420px] bg-mist md:aspect-auto md:min-h-[680px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.src}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={active.src}
                    alt={active.alt}
                    fill
                    unoptimized
                    className="object-cover object-center md:object-contain"
                    sizes="(max-width: 768px) 100vw, 420px"
                    priority={index === 0}
                  />
                </motion.div>
              </AnimatePresence>

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => goTo(index - 1)}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/30 bg-charcoal/45 p-2 text-white opacity-0 backdrop-blur-sm transition hover:bg-charcoal/70 group-hover:opacity-100 md:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(index + 1)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/30 bg-charcoal/45 p-2 text-white opacity-0 backdrop-blur-sm transition hover:bg-charcoal/70 group-hover:opacity-100 md:right-4"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.caption}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="flex min-h-[140px] flex-col justify-center border-t border-charcoal/10 bg-cream px-6 py-8 md:min-h-[680px] md:border-l md:border-t-0 md:px-8 md:py-10"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-earth">
                  Kai Mai in Nepal
                </p>
                <p className="mt-3 font-serif text-2xl font-bold leading-snug text-charcoal">
                  {active.caption}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {photos.length > 1 && (
            <div className="flex gap-2 border-t border-charcoal/10 bg-white px-5 py-4">
              {photos.map((photo, i) => (
                <button
                  key={photo.src}
                  type="button"
                  aria-label={`Go to photo ${i + 1} of ${photos.length}: ${photo.caption}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? "w-6 bg-forest" : "w-2 bg-charcoal/20 hover:bg-charcoal/35"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {showAll && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <div key={photo.src} className="liquid-glass overflow-hidden rounded-2xl">
              <div className="relative aspect-[4/3] bg-mist">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <p className="p-4 text-sm text-slate">{photo.caption}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
