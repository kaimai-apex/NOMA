"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

interface SectionTransitionProps {
  src: string;
  alt: string;
  caption?: string;
  subcaption?: string;
}

export function SectionTransition({ src, alt, caption, subcaption }: SectionTransitionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const captionY = useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -40]);
  const captionOpacity = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0, 1, 1, 0]);

  return (
    <div ref={ref} className="relative h-screen min-h-[560px] w-full overflow-hidden">
      <motion.div className="absolute inset-0 will-change-transform" style={{ scale, y }}>
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/55 via-charcoal/15 to-charcoal/75" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(26,32,44,0.35)_100%)]" />

      {(caption || subcaption) && (
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <motion.div
            className="liquid-glass-frosted max-w-3xl px-8 py-10 text-center md:px-12 md:py-14"
            style={{ y: captionY, opacity: captionOpacity }}
          >
            {subcaption && (
              <p className="coord text-xs tracking-[0.2em] text-earth md:text-sm">{subcaption}</p>
            )}
            {caption && (
              <p className="mt-3 font-serif text-3xl font-bold text-charcoal md:text-5xl lg:text-6xl">
                {caption}
              </p>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}
