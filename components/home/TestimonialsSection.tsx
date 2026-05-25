"use client";

import { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import type { Testimonial } from "@/types";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || testimonials.length <= 1) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [paused, testimonials.length]);

  if (!testimonials.length) return null;

  const t = testimonials[current];

  return (
    <section className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <ScrollReveal>
          <SectionHeader label="Testimonials" title="Stories from Our Travellers" pill />
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <div
            className="liquid-glass p-8 md:p-12"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="flex gap-1">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-earth text-earth" />
              ))}
            </div>
            <blockquote className="mt-6 font-serif text-xl leading-relaxed text-charcoal md:text-2xl">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center border-2 border-forest bg-forest/10 text-sm font-semibold text-forest">
                {t.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div>
                <p className="font-semibold text-charcoal">{t.name}</p>
                <p className="coord text-xs text-slate">
                  {t.destination}{t.year ? ` · ${t.year}` : ""}
                </p>
              </div>
            </div>
            {testimonials.length > 1 && (
              <div className="mt-8 flex justify-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCurrent(i)}
                    className={`h-2 w-2 transition-colors ${
                      i === current ? "bg-forest" : "bg-forest/20"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
