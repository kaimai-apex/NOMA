"use client";

import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PaymentSummaryProps {
  tourTitle: string;
  departureDate: string;
  numTravellers: number;
  pricePerPerson: number;
  depositPercentage: number;
  paymentType: "deposit" | "full";
  onPaymentTypeChange: (type: "deposit" | "full") => void;
  onCheckout: () => void;
  loading?: boolean;
}

export function PaymentSummary({
  tourTitle,
  departureDate,
  numTravellers,
  pricePerPerson,
  depositPercentage,
  paymentType,
  onPaymentTypeChange,
  onCheckout,
  loading,
}: PaymentSummaryProps) {
  const subtotal = pricePerPerson * numTravellers;
  const fullDiscount = paymentType === "full" ? subtotal * 0.05 : 0;
  const total = subtotal - fullDiscount;
  const depositAmount = total * (depositPercentage / 100);
  const amountDue = paymentType === "deposit" ? depositAmount : total;

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h3 className="font-serif text-xl">Order Summary</h3>

      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-slate">Tour</dt>
          <dd className="font-medium text-charcoal">{tourTitle}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate">Departure</dt>
          <dd className="font-medium text-charcoal">{departureDate}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate">Travellers</dt>
          <dd className="font-medium text-charcoal">{numTravellers}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate">Price per person</dt>
          <dd className="font-medium text-charcoal">{formatCurrency(pricePerPerson)}</dd>
        </div>
        <div className="flex justify-between border-t pt-3">
          <dt className="text-slate">Subtotal</dt>
          <dd className="font-medium text-charcoal">{formatCurrency(subtotal)}</dd>
        </div>
        {fullDiscount > 0 && (
          <div className="flex justify-between text-forest">
            <dt>Full payment discount (5%)</dt>
            <dd>-{formatCurrency(fullDiscount)}</dd>
          </div>
        )}
        <div className="flex justify-between border-t pt-3 text-lg font-semibold">
          <dt>{paymentType === "deposit" ? "Deposit due now" : "Total due"}</dt>
          <dd>{formatCurrency(amountDue)}</dd>
        </div>
      </dl>

      <div className="mt-6 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate">Payment Option</p>
        <button
          type="button"
          onClick={() => onPaymentTypeChange("deposit")}
          className={cn(
            "w-full rounded-lg border p-4 text-left transition-colors",
            paymentType === "deposit" ? "border-forest bg-forest/5" : "border-mist hover:border-forest/30"
          )}
        >
          <p className="font-semibold">Pay deposit ({depositPercentage}%)</p>
          <p className="mt-1 text-sm text-slate">Recommended — balance due 60 days before departure</p>
        </button>
        <button
          type="button"
          onClick={() => onPaymentTypeChange("full")}
          className={cn(
            "w-full rounded-lg border p-4 text-left transition-colors",
            paymentType === "full" ? "border-forest bg-forest/5" : "border-mist hover:border-forest/30"
          )}
        >
          <p className="font-semibold">Pay in full</p>
          <p className="mt-1 text-sm text-slate">Save 5% with full payment</p>
        </button>
      </div>

      <Button className="mt-6 w-full" variant="earth" size="lg" onClick={onCheckout} disabled={loading}>
        {loading ? "Redirecting to checkout..." : "Proceed to Payment"}
      </Button>
    </div>
  );
}
