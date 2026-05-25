"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { LiquidSection } from "@/components/shared/LiquidSection";
import { FAQ_ITEMS } from "@/lib/faq";

export function FaqSection() {
  return (
    <LiquidSection tone="light">
      <ScrollReveal>
        <SectionHeader
          label="FAQ"
          title="Questions people ask at 11pm"
          description="If it's on your mind before a call, the answer is probably here."
          pill
        />
      </ScrollReveal>

      <ScrollReveal delay={0.08}>
        <div className="liquid-glass-panel mx-auto max-w-3xl p-6 md:p-8">
          <Accordion type="single" collapsible className="w-full">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem key={item.question} value={`item-${i}`}>
                <AccordionTrigger className="text-left font-serif text-lg text-charcoal hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-slate">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </ScrollReveal>
    </LiquidSection>
  );
}
