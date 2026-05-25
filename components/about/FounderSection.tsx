"use client";

import Link from "next/link";
import Image from "next/image";
import { ExternalLink, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { openCalendlyPopup } from "@/components/shared/CalendlyEmbed";
import { CONTACT, FOUNDER } from "@/lib/contact";
import { MEDIA } from "@/lib/media";
import { LiquidSection } from "@/components/shared/LiquidSection";

interface FounderSectionProps {
  variant?: "full" | "compact";
}

export function FounderSection({ variant = "full" }: FounderSectionProps) {
  if (variant === "compact") {
    return (
      <LiquidSection tone="cream" className="py-20 lg:py-28">
        <div className="liquid-glass-panel p-6 md:p-10 lg:p-12">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
            <div>
              <span className="glass-pill coord inline-block px-4 py-1.5 text-[11px] font-semibold tracking-[0.15em] text-earth">
                The Founder
              </span>
              <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-charcoal md:text-4xl lg:text-5xl">
                {FOUNDER.name}
              </h2>
              <p className="mt-3 text-base font-medium text-slate md:text-lg">{FOUNDER.role}</p>
              <ul className="mt-6 max-w-xl space-y-3 text-lg text-slate md:text-xl">
                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-earth" />
                  <span>
                    Spent four months living in Kathmandu and Pokhara, building real relationships
                    with local operators
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-earth" />
                  <span>
                    Every trip is designed from personal experience on the trail — not recycled
                    brochures
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-earth" />
                  <span>Wharton graduate in finance and computer science</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-earth" />
                  <span>Adventure photographer across Nepal and Bhutan</span>
                </li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="glass-button-outline inline-flex rounded-full px-7 py-3 text-base font-bold"
                >
                  Read My Story →
                </Link>
                <button
                  type="button"
                  onClick={openCalendlyPopup}
                  className="glass-button-earth inline-flex rounded-full px-7 py-3 text-base font-bold shadow-glow-earth"
                >
                  Talk to Kai about your trip →
                </button>
              </div>
            </div>

            <div className="w-full">
              <LinkedInProfileCard featured />
            </div>
          </div>
        </div>
      </LiquidSection>
    );
  }

  return (
    <section className="mt-20">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-earth">
            The Founder Behind NOMA
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-charcoal md:text-4xl">
            {FOUNDER.name}
          </h2>
          <p className="mt-1 text-sm font-medium text-slate">{FOUNDER.role}</p>
          <p className="mt-1 text-sm text-earth">{FOUNDER.education}</p>

          <div className="mt-8 space-y-4 leading-relaxed text-slate">
            <p>
              NOMA Travel started with one conviction: the best Himalayan journeys come from people
              who have actually been there, not agencies recycling the same itineraries. Kai Mai
              graduated from the Wharton School with a focus on finance and computer science, then
              put the spreadsheets aside and spent four months living and traveling across Nepal.
            </p>
            <p>
              That time on the ground built deep, direct relationships with local operators, guides,
              and communities. Every trip NOMA designs draws on those connections and on Kai&apos;s
              firsthand experience across the country.
            </p>
          </div>

          <div className="mt-8">
            <h3 className="font-serif text-xl font-bold text-charcoal">Trips I&apos;ve done personally</h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {FOUNDER.experiences.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-earth" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-8 text-sm text-slate">
            Kai works one-on-one with every client to match the right journey to your pace, interests,
            and fitness level. No off-the-shelf packages.
          </p>

          <button
            type="button"
            onClick={openCalendlyPopup}
            className="glass-button-earth mt-6 inline-flex px-8 py-3 text-sm font-bold"
          >
            Talk to Kai about your trip →
          </button>
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <LinkedInProfileCard />
          <FounderSocialLinks className="mt-6 justify-center lg:justify-start" />
        </div>
      </div>

      <TravelGalleryPlaceholder />
    </section>
  );
}

function LinkedInProfileCard({ compact, featured }: { compact?: boolean; featured?: boolean }) {
  const showDetails = featured || !compact;

  return (
    <div
      className={`overflow-hidden border border-white/50 bg-white/70 shadow-lg backdrop-blur-xl ${
        featured ? "rounded-2xl shadow-glow-forest" : "rounded-xl"
      }`}
    >
      <div
        className={`relative w-full overflow-hidden bg-[#0077b5] ${
          featured ? "h-44 md:h-52" : compact ? "h-[88px]" : "h-[120px] md:h-[140px]"
        }`}
      >
        <Image
          src={MEDIA.founder.banner}
          alt=""
          width={1200}
          height={300}
          unoptimized
          className="h-full w-full object-cover object-center"
          sizes={featured ? "(max-width: 768px) 100vw, 560px" : "(max-width: 768px) 100vw, 360px"}
          priority
        />
      </div>
      <div className={`relative ${featured ? "px-7 pb-7" : compact ? "px-4 pb-4" : "px-5 pb-6"}`}>
        <div
          className={`relative shrink-0 overflow-hidden rounded-full border-4 border-white bg-mist shadow-sm ${
            featured
              ? "-mt-16 mb-4 h-28 w-28 md:-mt-[4.5rem] md:h-32 md:w-32"
              : compact
                ? "-mt-9 mb-2 h-16 w-16"
                : "-mt-12 mb-3 h-20 w-20 md:-mt-14 md:h-24 md:w-24"
          }`}
        >
          <Image
            src={MEDIA.founder.profile}
            alt={FOUNDER.name}
            width={200}
            height={200}
            unoptimized
            className="h-full w-full object-cover"
            sizes={featured ? "128px" : "96px"}
            priority
          />
        </div>

        <div className="flex items-start justify-between gap-3">
          <div>
            <h3
              className={`font-bold text-charcoal ${
                featured ? "text-2xl md:text-3xl" : compact ? "text-base" : "text-lg"
              }`}
            >
              {FOUNDER.name}
            </h3>
            <p
              className={`text-slate ${
                featured ? "mt-1 text-base md:text-lg" : compact ? "mt-0.5 text-xs" : "mt-0.5 text-sm"
              }`}
            >
              {FOUNDER.headline}
            </p>
          </div>
          <Linkedin
            className={`shrink-0 text-[#0077b5] ${featured ? "h-7 w-7" : compact ? "h-4 w-4" : "h-5 w-5"}`}
            aria-hidden="true"
          />
        </div>

        <p
          className={`mt-2 flex items-center gap-1.5 text-slate ${
            featured ? "text-sm md:text-base" : compact ? "text-[11px]" : "text-xs"
          }`}
        >
          <MapPin className={featured ? "h-4 w-4" : "h-3.5 w-3.5"} aria-hidden="true" />
          {FOUNDER.location}
        </p>

        {showDetails && (
          <>
            <div className={`border-t border-charcoal/10 ${featured ? "mt-6 pt-6" : "mt-4 pt-4"}`}>
              <p
                className={`font-semibold uppercase tracking-wider text-charcoal/70 ${
                  featured ? "text-sm" : "text-xs"
                }`}
              >
                About
              </p>
              <p
                className={`mt-2 leading-relaxed text-slate ${
                  featured ? "text-base md:text-lg" : "text-sm"
                }`}
              >
                {FOUNDER.linkedinAbout}
              </p>
            </div>

            <div className={`border-t border-charcoal/10 ${featured ? "mt-6 pt-6" : "mt-4 pt-4"}`}>
              <p
                className={`font-semibold uppercase tracking-wider text-charcoal/70 ${
                  featured ? "text-sm" : "text-xs"
                }`}
              >
                Experience
              </p>
              <ul className={`${featured ? "mt-4 space-y-4" : "mt-3 space-y-3"}`}>
                {FOUNDER.linkedinExperience.map((job) => (
                  <li key={`${job.title}-${job.company}`}>
                    <p className={`font-semibold text-charcoal ${featured ? "text-base" : "text-sm"}`}>
                      {job.title}
                    </p>
                    <p className={`text-slate ${featured ? "text-base" : "text-sm"}`}>{job.company}</p>
                    <p className={`text-slate/80 ${featured ? "text-sm" : "text-xs"}`}>
                      {job.period}
                      {"location" in job && job.location ? ` · ${job.location}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`border-t border-charcoal/10 ${featured ? "mt-6 pt-6" : "mt-4 pt-4"}`}>
              <p
                className={`font-semibold uppercase tracking-wider text-charcoal/70 ${
                  featured ? "text-sm" : "text-xs"
                }`}
              >
                Education
              </p>
              <p className={`mt-2 font-semibold text-charcoal ${featured ? "text-base" : "text-sm"}`}>
                The Wharton School
              </p>
              <p className={`text-slate ${featured ? "text-base" : "text-sm"}`}>
                BS Economics, Finance & Business Analytics
              </p>
              <p className={`text-slate/80 ${featured ? "text-sm" : "text-xs"}`}>
                Minors in Computer Science and Data Science
              </p>
            </div>
          </>
        )}

        <a
          href={CONTACT.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex w-full items-center justify-center gap-2 rounded-full border border-[#0077b5] font-semibold text-[#0077b5] transition hover:bg-[#0077b5]/5 ${
            featured ? "mt-7 px-5 py-3 text-base" : compact ? "mt-4 px-3 py-1.5 text-xs" : "mt-5 px-4 py-2 text-sm"
          }`}
        >
          View on LinkedIn
          <ExternalLink className={featured ? "h-5 w-5" : "h-4 w-4"} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

function FounderSocialLinks({ className }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-4 text-sm text-slate ${className ?? ""}`}>
      <li>
        <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 hover:text-forest">
          <Mail className="h-4 w-4" />
          Email
        </a>
      </li>
      <li>
        <a href={CONTACT.phoneHref} className="flex items-center gap-2 hover:text-forest">
          <Phone className="h-4 w-4" />
          Call
        </a>
      </li>
      <li>
        <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-forest">
          <Instagram className="h-4 w-4" />
          Instagram
        </a>
      </li>
      <li>
        <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-forest">
          <Linkedin className="h-4 w-4" />
          LinkedIn
        </a>
      </li>
    </ul>
  );
}

function TravelGalleryPlaceholder() {
  return (
    <div className="mt-16 rounded-xl border border-charcoal/10 bg-white p-8">
      <h3 className="font-serif text-xl font-bold text-charcoal">From the trail</h3>
      <p className="mt-2 text-sm text-slate">
        Travel photos from Nepal and beyond will be added here soon.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="flex aspect-[4/3] items-center justify-center rounded-lg border border-dashed border-charcoal/15 bg-mist text-xs text-slate"
          >
            Photo {i + 1}
          </div>
        ))}
      </div>
    </div>
  );
}
