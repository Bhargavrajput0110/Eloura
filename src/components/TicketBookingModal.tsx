"use client";

import { useState } from "react";
import { X, Printer } from "lucide-react";
import { formatInr, formatEventDate, buildWhatsAppUrl } from "@/lib/format";
import { TerrazzoEmblem } from "./TerrazzoEmblem";

export interface TicketTierDTO {
  id: string;
  name: string;
  description: string;
  price: number;
  capacity: number;
  soldCount: number;
}

export interface EventDTO {
  id: string;
  title: string;
  slug: string;
  subtitle: string;
  category: string;
  date: string;
  startTime: string;
  endTime: string;
  zone: string;
  coverImage: string;
  description: string;
  highlights: string;
  dressCode: string;
  tiers: TicketTierDTO[];
}

interface IssuedPass {
  orderCode: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  quantity: number;
  totalAmount: number;
  paymentMode: string;
  tierName: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  eventZone: string;
  qrDataUrl: string;
  paymentMessage: string;
}

interface TicketBookingModalProps {
  event: EventDTO;
  whatsappNumber: string;
  onClose: () => void;
  onBooked?: () => void;
}

export function TicketBookingModal({
  event,
  whatsappNumber,
  onClose,
  onBooked,
}: TicketBookingModalProps) {
  const availableTiers = event.tiers;
  const firstAvailable =
    availableTiers.find((t) => t.capacity - t.soldCount > 0) ?? availableTiers[0];

  const [tierId, setTierId] = useState(firstAvailable?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMode, setPaymentMode] = useState<"DEMO_INSTANT" | "PAY_AT_VENUE">(
    "DEMO_INSTANT"
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [issuedPass, setIssuedPass] = useState<IssuedPass | null>(null);

  const selectedTier = availableTiers.find((t) => t.id === tierId);
  const remaining = selectedTier
    ? Math.max(0, selectedTier.capacity - selectedTier.soldCount)
    : 0;
  const total = (selectedTier?.price ?? 0) * quantity;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId: event.id,
          tierId,
          quantity,
          guestName,
          guestEmail,
          guestPhone,
          paymentMode,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to book tickets.");
        setSubmitting(false);
        return;
      }

      setIssuedPass({
        orderCode: data.order.orderCode,
        guestName: data.order.guestName,
        guestEmail: data.order.guestEmail,
        guestPhone: data.order.guestPhone,
        quantity: data.order.quantity,
        totalAmount: data.order.totalAmount,
        paymentMode: data.order.paymentMode,
        tierName: data.order.tier.name,
        eventTitle: data.order.event.title,
        eventDate: data.order.event.date,
        eventTime: `${data.order.event.startTime} – ${data.order.event.endTime}`,
        eventZone: data.order.event.zone,
        qrDataUrl: data.qrDataUrl,
        paymentMessage: data.paymentMessage,
      });
      onBooked?.();
    } catch {
      setError("Network error while booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-espresso/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-cream border border-espresso/12 rounded-[28px] max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-cream/95 backdrop-blur-sm px-7 py-6 border-b border-espresso/10 flex items-center justify-between rounded-t-[28px]">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-terracotta">
              {issuedPass ? "Pass Confirmed" : "Event Passes"}
            </p>
            <h3 className="font-display text-3xl text-espresso mt-0.5">{event.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-full bg-limestone text-espresso hover:bg-sand transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {issuedPass ? (
          <div className="p-7 sm:p-9 space-y-6">
            <div
              id="eloura-ticket-pass"
              className="border border-espresso/15 rounded-[22px] overflow-hidden bg-limestone"
            >
              <div className="bg-espresso text-cream px-6 py-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <TerrazzoEmblem className="w-9 h-5 text-blush" />
                  <p className="font-display tracking-[0.3em] text-xl">ELOURA</p>
                </div>
                <p className="font-mono text-sm tracking-widest text-blush">
                  {issuedPass.orderCode}
                </p>
              </div>

              <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-7 space-y-4">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-olive font-medium">
                    {issuedPass.paymentMode === "PAY_AT_VENUE"
                      ? "Reserved · Pay at Host Desk"
                      : "Confirmed · E-Ticket"}
                  </p>
                  <h4 className="font-display text-3xl text-espresso leading-tight">
                    {issuedPass.eventTitle}
                  </h4>
                  <p className="text-xs text-taupe">
                    {formatEventDate(issuedPass.eventDate)} · {issuedPass.eventTime}
                    <br />
                    {issuedPass.eventZone}
                  </p>

                  <div className="pt-4 border-t border-espresso/12 grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-taupe">Guest</p>
                      <p className="font-medium text-espresso mt-0.5">{issuedPass.guestName}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-taupe">Pass</p>
                      <p className="font-medium text-espresso mt-0.5">
                        {issuedPass.tierName} × {issuedPass.quantity}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-taupe">Total</p>
                      <p className="font-medium text-terracotta mt-0.5">
                        {formatInr(issuedPass.totalAmount)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-taupe">Phone</p>
                      <p className="font-medium text-espresso mt-0.5">{issuedPass.guestPhone}</p>
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-5 flex flex-col items-center justify-center bg-cream p-4 rounded-2xl border border-espresso/10">
                  <img
                    src={issuedPass.qrDataUrl}
                    alt={`QR Pass ${issuedPass.orderCode}`}
                    className="w-40 h-40 rounded-lg"
                  />
                  <p className="text-[9px] uppercase tracking-[0.24em] text-taupe mt-2.5 text-center">
                    Present at Entrance
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 border border-espresso/25 text-espresso hover:border-espresso px-6 py-3 rounded-full text-[11px] uppercase tracking-[0.22em] transition"
              >
                <Printer className="w-3.5 h-3.5" />
                Print / Save PDF
              </button>
              <a
                href={buildWhatsAppUrl(
                  whatsappNumber,
                  `Hello Eloura, I just booked passes for ${issuedPass.eventTitle}.\nPass Code: ${issuedPass.orderCode}\nTier: ${issuedPass.tierName} × ${issuedPass.quantity}\nGuest: ${issuedPass.guestName}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-olive hover:opacity-90 text-cream px-6 py-3 rounded-full text-[11px] uppercase tracking-[0.22em] transition"
              >
                Share on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-7 sm:p-9 space-y-7">
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-taupe border-b border-espresso/10 pb-4">
              <span>{formatEventDate(event.date)}</span>
              <span>
                {event.startTime} – {event.endTime}
              </span>
              <span>{event.zone}</span>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-taupe mb-3">
                Select Pass Tier
              </p>
              <div className="space-y-2.5">
                {availableTiers.map((tier) => {
                  const left = Math.max(0, tier.capacity - tier.soldCount);
                  const soldOut = left === 0;
                  const active = tier.id === tierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      disabled={soldOut}
                      onClick={() => {
                        setTierId(tier.id);
                        setQuantity(1);
                      }}
                      className={`w-full text-left p-4 rounded-2xl border transition flex items-start justify-between gap-4 ${
                        soldOut
                          ? "opacity-45 cursor-not-allowed bg-sand/40 border-espresso/10"
                          : active
                            ? "bg-limestone border-terracotta"
                            : "bg-cream border-espresso/12 hover:border-espresso/30"
                      }`}
                    >
                      <div>
                        <p className="font-medium text-sm text-espresso">{tier.name}</p>
                        <p className="text-xs text-taupe mt-0.5">{tier.description}</p>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-olive mt-1.5">
                          {soldOut ? "Sold Out" : `${left} available`}
                        </p>
                      </div>
                      <span className="font-display text-2xl text-espresso shrink-0">
                        {formatInr(tier.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-1.5">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Riya Sharma"
                  className="w-full bg-transparent border-b border-espresso/25 py-2 text-sm text-espresso focus:outline-none focus:border-terracotta"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  required
                  type="tel"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="+91 98200 00000"
                  className="w-full bg-transparent border-b border-espresso/25 py-2 text-sm text-espresso focus:outline-none focus:border-terracotta"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-1.5">
                  Email *
                </label>
                <input
                  required
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="riya@example.com"
                  className="w-full bg-transparent border-b border-espresso/25 py-2 text-sm text-espresso focus:outline-none focus:border-terracotta"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-1.5">
                  Quantity
                </label>
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full bg-cream border-b border-espresso/25 py-2 text-sm text-espresso focus:outline-none focus:border-terracotta"
                >
                  {Array.from({ length: Math.min(8, Math.max(1, remaining)) }, (_, i) => i + 1).map(
                    (n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Pass" : "Passes"}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-taupe mb-2.5">
                Checkout Mode
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMode("DEMO_INSTANT")}
                  className={`py-3 px-4 rounded-full text-[11px] uppercase tracking-[0.18em] border transition ${
                    paymentMode === "DEMO_INSTANT"
                      ? "bg-espresso text-cream border-espresso"
                      : "bg-cream text-espresso border-espresso/20"
                  }`}
                >
                  Instant E-Ticket
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMode("PAY_AT_VENUE")}
                  className={`py-3 px-4 rounded-full text-[11px] uppercase tracking-[0.18em] border transition ${
                    paymentMode === "PAY_AT_VENUE"
                      ? "bg-espresso text-cream border-espresso"
                      : "bg-cream text-espresso border-espresso/20"
                  }`}
                >
                  Pay at Host Desk
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-1.5">
                Notes (Optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Dietary preferences or guest note"
                className="w-full bg-transparent border-b border-espresso/25 py-2 text-sm text-espresso focus:outline-none focus:border-terracotta"
              />
            </div>

            {error && (
              <p className="text-xs text-terracotta border-l-2 border-terracotta pl-3 py-1">
                {error}
              </p>
            )}

            <div className="pt-5 border-t border-espresso/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-taupe">Total</p>
                <p className="font-display text-3xl text-espresso">{formatInr(total)}</p>
              </div>
              <button
                type="submit"
                disabled={submitting || remaining === 0}
                className="bg-terracotta hover:bg-terracotta-deep disabled:opacity-45 text-cream px-8 py-4 rounded-full text-[11px] uppercase tracking-[0.24em] font-medium transition"
              >
                {submitting ? "Confirming..." : "Confirm & Get QR Pass"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
