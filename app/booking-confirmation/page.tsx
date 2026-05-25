import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

interface BookingConfirmationPageProps {
  searchParams: Promise<{ session_id?: string }>;
}

export default async function BookingConfirmationPage({
  searchParams,
}: BookingConfirmationPageProps) {
  const { session_id } = await searchParams;

  return (
    <div className="bg-cream pt-24 pb-20">
      <div className="mx-auto max-w-xl px-4 text-center lg:px-8">
        <CheckCircle className="mx-auto h-16 w-16 text-forest" />
        <h1 className="mt-6 font-serif text-3xl md:text-4xl">Your trip is confirmed!</h1>
        <p className="mt-4 text-lg text-slate">
          Thank you for booking with NOMA TRAVEL. We&apos;re excited to share this journey with you.
        </p>
        {session_id && (
          <p className="mt-2 text-sm text-slate">
            Reference: <span className="font-mono">{session_id.slice(0, 20)}...</span>
          </p>
        )}
        <p className="mt-6 text-slate">
          Check your email for full booking details, packing lists, and next steps.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button asChild variant="earth" size="lg">
            <Link href="/account">View My Bookings</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/tours">Browse More Tours</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
