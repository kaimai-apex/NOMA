"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { LiquidSection } from "@/components/shared/LiquidSection";

export function FieldNotesSignup() {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, firstName }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
        setFirstName("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <LiquidSection tone="cream">
      <ScrollReveal>
        <div className="liquid-glass-panel grid gap-10 p-8 md:grid-cols-2 md:p-12">
          <div>
            <p className="coord text-xs tracking-[0.15em] text-earth">Field Notes from Nepal</p>
            <h2 className="mt-3 font-serif text-3xl font-bold text-charcoal md:text-4xl">
              Free field notes from Nepal.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate">
              A 12-page PDF of my honest notebook: best operators, biggest mistakes, and the things
              every blog gets wrong. Plus one email every two weeks with new photos and a story.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-slate">
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-earth" />
                Which operators actually show up
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-earth" />
                What the helicopter is worth (and what it isn&apos;t)
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-earth" />
                Real costs, real mistakes, no brochure talk
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-center">
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                className="w-full rounded-full border border-forest/15 bg-white/80 px-4 py-3 text-sm outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
              />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-full border border-forest/15 bg-white/80 px-4 py-3 text-sm outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="glass-button-earth w-full rounded-full px-6 py-3 text-sm font-bold disabled:opacity-60"
              >
                {status === "loading" ? "Sending..." : "Send it →"}
              </button>
            </form>
            <p className="mt-4 text-xs text-slate">
              No spam. Unsubscribe in one click. ~2 emails/month.
            </p>
            {status === "success" && (
              <p className="mt-3 text-sm text-forest">Check your inbox for Field Notes from Nepal.</p>
            )}
            {status === "error" && (
              <p className="mt-3 text-sm text-red-600">Something went wrong. Please try again.</p>
            )}
          </div>
        </div>
      </ScrollReveal>
    </LiquidSection>
  );
}
