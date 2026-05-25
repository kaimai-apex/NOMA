import { CONTACT } from "@/lib/contact";

export default function PrivacyPage() {
  return (
    <div className="bg-cream pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <h1 className="font-serif text-4xl">Privacy Policy</h1>
        <div className="mt-8 space-y-4 text-slate">
          <p>NOMA TRAVEL respects your privacy. This policy describes how we collect, use, and protect your personal information.</p>
          <p>We collect information you provide when booking tours, contacting us, or subscribing to our newsletter. This may include your name, email, phone number, and travel preferences.</p>
          <p>We use this information to process bookings, communicate about your trip, and send relevant travel content. We do not sell your data to third parties.</p>
          <p>For questions, contact us at {CONTACT.email}.</p>
        </div>
      </div>
    </div>
  );
}
