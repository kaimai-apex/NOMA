"use client";

import { useEffect } from "react";

interface CalendlyEmbedProps {
  url?: string;
  className?: string;
  minHeight?: number;
}

export function CalendlyEmbed({
  url,
  className,
  minHeight = 700,
}: CalendlyEmbedProps) {
  const calendlyUrl = url || process.env.NEXT_PUBLIC_CALENDLY_URL;

  useEffect(() => {
    if (document.querySelector('script[src*="calendly"]')) return;
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  if (!calendlyUrl) {
    return (
      <div className="flex h-64 items-center justify-center rounded-lg bg-mist text-slate">
        Calendly URL not configured
      </div>
    );
  }

  return (
    <div
      className={`calendly-inline-widget ${className || ""}`}
      data-url={calendlyUrl}
      style={{ minWidth: 320, height: minHeight }}
    />
  );
}

export function openCalendlyPopup() {
  const url = process.env.NEXT_PUBLIC_CALENDLY_URL;
  if (url && window.Calendly) {
    window.Calendly.initPopupWidget({ url });
  }
}
