import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { ItineraryDay } from "@/types";

interface TourItineraryProps {
  days: ItineraryDay[];
}

const mealIcons: Record<string, string> = {
  breakfast: "B",
  lunch: "L",
  dinner: "D",
};

export function TourItinerary({ days }: TourItineraryProps) {
  if (!days?.length) return null;

  const sorted = [...days].sort((a, b) => a.day_number - b.day_number);

  return (
    <section>
      <h2 className="mb-6 font-serif text-2xl">Itinerary</h2>
      <Accordion type="single" collapsible className="w-full">
        {sorted.map((day) => (
          <AccordionItem key={day.id} value={`day-${day.day_number}`}>
            <AccordionTrigger className="text-left">
              <span>
                <span className="mr-3 font-semibold text-earth">Day {day.day_number}</span>
                {day.title}
              </span>
            </AccordionTrigger>
            <AccordionContent>
              {day.description && <p className="mb-4 text-slate">{day.description}</p>}
              {day.accommodation && (
                <p className="text-sm"><strong>Accommodation:</strong> {day.accommodation}</p>
              )}
              {day.meals && day.meals.length > 0 && (
                <div className="mt-2 flex items-center gap-2 text-sm">
                  <strong>Meals:</strong>
                  {day.meals.map((meal) => (
                    <span
                      key={meal}
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-mist text-xs font-semibold"
                      title={meal}
                    >
                      {mealIcons[meal] || meal[0].toUpperCase()}
                    </span>
                  ))}
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
