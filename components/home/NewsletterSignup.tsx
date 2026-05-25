"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { LiquidSection } from "@/components/shared/LiquidSection";

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <LiquidSection tone="cream">
      <div className="mx-auto max-w-xl text-center">
        <ScrollReveal>
          <p className="coord text-xs tracking-[0.15em] text-earth">Newsletter</p>
          <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">Get Inspired</h2>
          <p className="mt-4 text-slate">
            Destination guides, travel tips, and exclusive offers — straight to your inbox.
          </p>
          <form
            onSubmit={handleSubmit}
            className="liquid-glass-frosted mx-auto mt-8 flex max-w-md flex-col gap-3 rounded-2xl p-4 sm:flex-row"
          >
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="relative z-10 flex-1 rounded-full border border-forest/15 bg-white/80 px-4 py-2.5 text-sm outline-none backdrop-blur-sm focus:border-forest focus:ring-2 focus:ring-forest/20"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="glass-button relative z-10 rounded-full px-6 py-2.5 text-sm font-bold disabled:opacity-60"
            >
              {status === "loading" ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
          {status === "success" && (
            <p className="mt-4 text-sm text-forest">Welcome to the NOMA TRAVEL community!</p>
          )}
          {status === "error" && (
            <p className="mt-4 text-sm text-red-600">Something went wrong. Please try again.</p>
          )}
        </ScrollReveal>
      </div>
    </LiquidSection>
  );
}
