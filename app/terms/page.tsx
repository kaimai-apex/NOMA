import { CONTACT } from "@/lib/contact";

export default function TermsPage() {
  return (
    <div className="bg-cream pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <h1 className="font-serif text-4xl">Terms & Conditions</h1>
        <div className="mt-8 space-y-4 text-slate">
          <p>By booking a tour with NOMA TRAVEL, you agree to these terms and conditions.</p>
          <p><strong>Bookings:</strong> A deposit secures your place. Full balance is due 60 days before departure unless paying in full at booking.</p>
          <p><strong>Cancellation:</strong> Free cancellation up to 30 days before departure. Cancellations within 30 days may incur fees.</p>
          <p><strong>Travel Insurance:</strong> Comprehensive travel insurance is mandatory for all trekking tours.</p>
          <p><strong>Liability:</strong> NOMA TRAVEL acts as an agent for local service providers. We are not liable for events beyond our control including weather, flight delays, or natural disasters.</p>
          <p>For questions, contact {CONTACT.email}.</p>
        </div>
      </div>
    </div>
  );
}
