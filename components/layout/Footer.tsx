"use client";

import { useState } from "react";
import Link from "next/link";
import { Instagram, Linkedin } from "lucide-react";
import { CONTACT } from "@/lib/contact";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/tours", label: "Tours" },
  { href: "/destinations", label: "Destinations" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
];

const destinations = [
  { href: "/destinations/nepal", label: "Nepal" },
  { href: "/destinations/bhutan", label: "Bhutan" },
];

const TRUST_MARKS = ["Wharton", "ASTA", "CLIA", "IATA"];

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleFieldNotes(e: React.FormEvent) {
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
    <footer className="border-t-2 border-forest bg-charcoal text-cream">
      <div className="border-b border-cream/10 bg-mist/10 py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 px-4 lg:px-8">
          {TRUST_MARKS.map((mark) => (
            <span
              key={mark}
              className="coord text-[11px] tracking-[0.18em] text-cream/40"
            >
              {mark}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-serif text-2xl font-bold text-white">NOMA TRAVEL</h3>
            <p className="mt-2 text-sm text-cream/70">Explore the Uncommon</p>
            <p className="mt-4 text-sm text-cream/60">
              Email Kai directly — replies within 24 hours:{" "}
              <a href={`mailto:${CONTACT.email}`} className="text-cream hover:text-white">
                {CONTACT.email}
              </a>
            </p>
            <form onSubmit={handleFieldNotes} className="mt-6 flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                placeholder="Field Notes from Nepal"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 rounded-full border border-cream/20 bg-charcoal px-4 py-2 text-sm text-white placeholder:text-cream/50 outline-none focus:border-earth"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="glass-button-earth rounded-full px-5 py-2 text-sm font-bold disabled:opacity-60"
              >
                {status === "loading" ? "..." : "Send it →"}
              </button>
            </form>
            {status === "success" && (
              <p className="mt-2 text-sm text-green-400">Check your inbox for Field Notes.</p>
            )}
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-cream/70 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Destinations
            </h4>
            <ul className="space-y-2">
              {destinations.map((d) => (
                <li key={d.href}>
                  <Link href={d.href} className="text-sm text-cream/70 hover:text-white">
                    {d.label}
                  </Link>
                </li>
              ))}
              <li className="text-sm text-cream/40">Vietnam & Laos · 2027</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-cream/70">
              <li>
                <a href={`mailto:${CONTACT.email}`} className="hover:text-white">
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={CONTACT.phoneHref} className="hover:text-white">
                  {CONTACT.phone}
                </a>
              </li>
            </ul>
            <div className="mt-4 flex gap-4">
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 text-cream/70 hover:text-white" />
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5 text-cream/70 hover:text-white" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-sm text-cream/50 md:flex-row">
          <p>© 2025 NOMA TRAVEL. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
