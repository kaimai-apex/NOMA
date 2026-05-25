"use client";

import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { openCalendlyPopup } from "@/components/shared/CalendlyEmbed";

export function FloatingCalendlyButton() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={openCalendlyPopup}
      aria-label="Talk to Kai — free 30-minute call"
      className="glass-button-earth fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold shadow-glow-earth transition hover:scale-[1.03] max-md:mb-[env(safe-area-inset-bottom)] md:bottom-8 md:right-8 md:px-6 md:py-3.5 md:text-base"
    >
      <Phone className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
      Talk to Kai →
    </button>
  );
}
