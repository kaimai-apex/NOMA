import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  pill?: boolean;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "center",
  className,
  pill = false,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" && "text-center",
        className
      )}
    >
      {label && (
        pill ? (
          <div className={cn("mb-4", align === "center" && "flex justify-center")}>
            <span className="glass-pill coord inline-block px-4 py-1.5 text-[11px] font-semibold tracking-[0.15em] text-earth">
              {label}
            </span>
          </div>
        ) : (
          <p className="coord mb-2 text-xs font-semibold tracking-[0.2em] text-earth">
            {label}
          </p>
        )
      )}
      <h2 className="font-serif text-3xl tracking-tight md:text-4xl lg:text-5xl">{title}</h2>
      {description && (
        <p className={cn("mt-4 text-lg text-slate", align === "center" && "mx-auto max-w-2xl")}>
          {description}
        </p>
      )}
    </div>
  );
}
