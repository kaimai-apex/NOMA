"use client";

import { useCallback, useEffect, useId, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { JOURNEY_BUCKETS } from "@/lib/journey-buckets";

export function JourneyBanner() {
  const [active, setActive] = useState<string>(JOURNEY_BUCKETS[0]?.slug ?? "");
  const panelId = useId();
  const activeBucket = JOURNEY_BUCKETS.find((b) => b.slug === active) ?? null;

  const toggle = useCallback((slug: string) => {
    setActive((current) => (current === slug ? "" : slug));
  }, []);

  return (
    <div>
      <div className="rounded-2xl border border-white/40 bg-white/40 p-3 shadow-md backdrop-blur-xl md:p-4">
        <div className="flex flex-wrap justify-center gap-2 md:gap-3">
          {JOURNEY_BUCKETS.map((bucket) => {
            const isActive = active === bucket.slug;
            const controlsId = `${panelId}-${bucket.slug}`;
            return (
              <motion.button
                key={bucket.slug}
                type="button"
                id={controlsId}
                aria-expanded={isActive}
                aria-controls={`${controlsId}-panel`}
                onMouseEnter={() => setActive(bucket.slug)}
                onFocus={() => setActive(bucket.slug)}
                onClick={() => toggle(bucket.slug)}
                animate={{
                  scale: isActive ? 1.05 : 1,
                  y: isActive ? -3 : 0,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 28 }}
                className={`relative rounded-xl px-4 py-3 text-left transition-all md:px-5 md:py-4 ${
                  isActive
                    ? "z-10 border border-white/20 bg-forest/95 text-cream shadow-glow-forest backdrop-blur-md"
                    : "border border-white/50 bg-white/70 text-charcoal shadow-sm backdrop-blur-md hover:bg-white/90 hover:shadow-md"
                }`}
              >
                <span
                  className={`block text-[10px] font-semibold uppercase tracking-[0.12em] md:text-xs ${
                    isActive ? "text-earth" : "text-earth/80"
                  }`}
                >
                  {bucket.destinations.join(" · ")}
                </span>
                <span className="mt-1 flex items-center gap-1.5 font-serif text-base font-bold md:text-lg">
                  {bucket.title}
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform ${isActive ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </span>
                <span
                  className={`mt-0.5 block text-xs md:text-sm ${
                    isActive ? "text-cream/80" : "text-slate"
                  }`}
                >
                  {bucket.tagline}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeBucket && (
          <motion.div
            key={activeBucket.slug}
            id={`${panelId}-${activeBucket.slug}-panel`}
            role="region"
            aria-labelledby={`${panelId}-${activeBucket.slug}`}
            initial={{ opacity: 0, y: 10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: 6, height: 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            className="overflow-hidden"
          >
            <div className="liquid-glass-frosted mt-4 overflow-hidden rounded-2xl">
              <div className="border-b border-white/40 bg-forest/5 px-6 py-4">
                <h3 className="font-serif text-xl font-bold text-charcoal">
                  {activeBucket.title}
                </h3>
                <p className="mt-1 text-sm text-slate">{activeBucket.tagline}</p>
              </div>
              <div className="px-6 py-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-earth">
                  Example journeys
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {activeBucket.examples.map((ex) => (
                    <li key={ex} className="flex items-start gap-2 text-sm text-slate">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-earth" />
                      {ex}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/tours/${activeBucket.slug}`}
                  className="mt-5 inline-block text-sm font-semibold text-forest hover:text-earth"
                >
                  Learn more →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
