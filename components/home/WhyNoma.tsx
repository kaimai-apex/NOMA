import { Mountain, Users, ClipboardList, Leaf } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { LiquidSection } from "@/components/shared/LiquidSection";

const features: { icon: LucideIcon; title: string; description: string; iconBg: string; iconColor: string }[] = [
  {
    icon: Mountain,
    title: "You'll know the operators by name",
    description:
      "Not \"trusted partners\" — actual relationships built over four months on the ground in Nepal.",
    iconBg: "bg-forest/10",
    iconColor: "text-forest",
  },
  {
    icon: Users,
    title: "Designed for you, not for 12 strangers",
    description:
      "Every trip is a custom party of one to twelve people — yours. No fixed departures unless you ask for one.",
    iconBg: "bg-earth/10",
    iconColor: "text-earth",
  },
  {
    icon: ClipboardList,
    title: "No template, no upsell",
    description:
      "Each itinerary is built from scratch around your pace, interests, and risk tolerance.",
    iconBg: "bg-mist",
    iconColor: "text-charcoal",
  },
  {
    icon: Leaf,
    title: "Money stays in the village",
    description:
      "I work directly with local outfitters — no Western middleman taking a cut you never see.",
    iconBg: "bg-forest/10",
    iconColor: "text-forest",
  },
];

export function WhyNoma() {
  return (
    <LiquidSection tone="light">
      <ScrollReveal>
        <SectionHeader label="Why NOMA" title="Why Travel with NOMA?" pill />
      </ScrollReveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, i) => (
          <ScrollReveal key={feature.title} delay={0.04 + i * 0.05}>
            <div className="liquid-glass group h-full rounded-2xl p-6">
              <div
                className={`mb-5 inline-flex rounded-xl border border-white/60 p-3 backdrop-blur-sm ${feature.iconBg} ${feature.iconColor}`}
              >
                <feature.icon size={22} />
              </div>
              <h3 className="font-serif text-lg font-bold text-charcoal">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate">{feature.description}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </LiquidSection>
  );
}
