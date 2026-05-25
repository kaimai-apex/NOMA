import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "destination" | "difficulty" | "outline";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide",
        variant === "default" && "bg-forest text-cream",
        variant === "destination" && "bg-earth/10 text-earth",
        variant === "difficulty" && "bg-mist text-charcoal",
        variant === "outline" && "border border-forest/30 text-forest",
        className
      )}
    >
      {children}
    </span>
  );
}
