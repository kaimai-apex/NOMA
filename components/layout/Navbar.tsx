"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, User, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { openCalendlyPopup } from "@/components/shared/CalendlyEmbed";

const navLinks = [
  { href: "/tours", label: "Tours" },
  { href: "/destinations", label: "Destinations" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<{ email?: string } | null>(null);
  const [onHero, setOnHero] = useState(true);

  useEffect(() => {
    const onScroll = () => setOnHero(window.scrollY < window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return;
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
  }, []);

  function closeMobile() {
    setMobileOpen(false);
  }

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4">
      <div className="relative w-full md:max-w-fit">
        <div
          className={cn(
            "flex w-full items-center gap-1 px-2 py-2 transition-all duration-300 md:w-auto",
            onHero
              ? "glass-pill-hero rounded-full"
              : "liquid-glass-frosted rounded-full shadow-glow-forest"
          )}
        >
          <Link href="/" className="flex items-center gap-2 px-3 py-1.5">
            <span className="font-serif text-sm font-bold tracking-widest text-forest">
              NOMA TRAVEL
            </span>
          </Link>

          <div className="mx-1 hidden h-4 w-px bg-forest/25 md:block" />

          <nav className="hidden items-center md:flex" aria-label="Main">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "px-3 py-1.5 text-sm transition hover:text-forest",
                  isActive(link.href) ? "font-semibold text-forest" : "text-slate"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mx-1 hidden h-4 w-px bg-forest/25 md:block" />

          <div className="flex-1 md:hidden" />

          {user && (
            <Link
              href="/account"
              className="hidden items-center gap-1 px-2 py-1.5 text-sm text-slate transition hover:text-forest md:flex"
            >
              <User className="h-4 w-4" />
              Account
            </Link>
          )}

          <button
            type="button"
            onClick={openCalendlyPopup}
            className="glass-button-earth inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-bold tracking-tight"
          >
            Plan my trip
            <ArrowRight size={14} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="ml-1 flex h-8 w-8 items-center justify-center border border-forest/25 text-slate transition hover:text-forest md:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="liquid-glass-frosted absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobile}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "block px-5 py-3 text-sm font-medium transition hover:text-forest",
                    isActive(link.href) ? "text-forest" : "text-slate"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              {user && (
                <Link
                  href="/account"
                  onClick={closeMobile}
                  className="block px-5 py-3 text-sm font-medium text-slate transition hover:text-forest"
                >
                  My Account
                </Link>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
