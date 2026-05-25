"use client";

import { MEDIA } from "@/lib/media";

export function HeroBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-cream" />

      <video
        className="absolute inset-0 h-full w-full object-cover grayscale contrast-[1.55] brightness-[1.14]"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src={MEDIA.heroVideo} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_12%,rgba(45,74,62,0.12),transparent_36%),radial-gradient(circle_at_84%_78%,rgba(45,74,62,0.10),transparent_34%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_72%_56%_at_50%_44%,rgba(245,240,232,0.88)_0%,rgba(245,240,232,0.55)_44%,transparent_100%)]" />
    </div>
  );
}
