import { Check, X } from "lucide-react";

interface TourInclusionsProps {
  inclusions: string[] | null;
  exclusions: string[] | null;
}

export function TourInclusions({ inclusions, exclusions }: TourInclusionsProps) {
  return (
    <section>
      <h2 className="mb-6 font-serif text-2xl">What&apos;s Included</h2>
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h3 className="mb-4 flex items-center gap-2 font-semibold text-forest">
            <Check className="h-5 w-5" /> Included
          </h3>
          <ul className="space-y-2">
            {inclusions?.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-slate">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 flex items-center gap-2 font-semibold text-charcoal">
            <X className="h-5 w-5" /> Not Included
          </h3>
          <ul className="space-y-2">
            {exclusions?.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-slate">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-slate/50" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
