"use client";

import { openCalendlyPopup } from "@/components/shared/CalendlyEmbed";

interface ConsultingCtaProps {
  variant?: "banner" | "inline";
}

export function ConsultingCta({ variant = "banner" }: ConsultingCtaProps) {
  if (variant === "inline") {
    return (
      <div className="liquid-glass-frosted rounded-2xl p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-earth">How it works</p>
        <h3 className="mt-2 font-serif text-xl font-bold text-charcoal">
          A trip, designed in three conversations
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate">
          First call: where you&apos;re going, who&apos;s coming, what you want. I send a custom
          proposal. Second call: we shape it. Third call: we book it. I stay on call through the
          trip.
        </p>
        <button
          type="button"
          onClick={openCalendlyPopup}
          className="glass-button-earth mt-5 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold"
        >
          Start with the first call →
        </button>
      </div>
    );
  }

  return (
    <div className="liquid-glass-frosted rounded-2xl px-6 py-10 md:px-10 md:py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-earth">How it works</p>
      <h2 className="mt-3 font-serif text-3xl font-bold text-charcoal md:text-4xl">
        A trip, designed in three conversations
      </h2>
      <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-charcoal/80">
        Most trips I build come together in about three calls over two weeks. First call: where
        you&apos;re going, who&apos;s coming, what you actually want out of it. I send back a custom
        proposal. Second call: we shape it. Third call: we book it. Then I stay on call through
        the trip.
      </p>
      <ul className="mt-6 max-w-xl space-y-2 text-sm text-slate">
        <li className="flex items-start gap-2">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-earth" />
          No pitch, no obligation — if we&apos;re not a fit, I&apos;ll point you to someone who is
        </li>
      </ul>
      <button
        type="button"
        onClick={openCalendlyPopup}
        className="glass-button-earth mt-8 inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-bold shadow-glow-earth"
      >
        Start with the first call →
      </button>
    </div>
  );
}
