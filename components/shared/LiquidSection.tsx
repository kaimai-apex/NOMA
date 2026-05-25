import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface LiquidSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "light" | "cream" | "dark";
}

export function LiquidSection({ children, className, id, tone = "light" }: LiquidSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden py-20 lg:py-28",
        tone === "light" && "section-mesh-light",
        tone === "cream" && "section-mesh-cream",
        tone === "dark" && "section-mesh-dark",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(139,105,20,0.08),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(45,74,62,0.1),transparent_45%)]" />
      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">{children}</div>
    </section>
  );
}
