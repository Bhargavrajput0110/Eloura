"use client";

import { useState, useEffect } from "react";
import { buildWhatsAppUrl, formatEventDate } from "@/lib/format";
import { FiligreeDivider } from "./BotanicalBackdrop";
import { BlurText } from "./reactbits/BlurText";
import { Magnet } from "./reactbits/Magnet";

interface ReservationSectionProps {
  brandName: string;
  phone: string;
  whatsappNumber: string;
  hours: string;
  address: string;
}

interface ConfirmedReservation {
  referenceCode: string;
  guestName: string;
  guestPhone: string;
  date: string;
  timeSlot: string;
  guests: number;
  seatingPreference: string;
  occasion: string | null;
  message: string | null;
}

const TIME_SLOTS = [
  "12:30 PM",
  "1:30 PM",
  "2:30 PM",
  "5:30 PM",
  "7:00 PM",
  "8:00 PM",
  "8:30 PM",
  "9:30 PM",
  "10:30 PM",
];

const SEATING_ZONES = [
  "The Curved Bar",
  "The Main Room (Olive Lounge)",
  "The Long Table (Groups)",
  "No Preference",
];

export function ReservationSection({
  brandName,
  phone,
  whatsappNumber,
  hours,
  address,
}: ReservationSectionProps) {
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("8:00 PM");

  useEffect(() => {
    setDate(new Date(Date.now() + 86400000).toISOString().split("T")[0]);
  }, []);
  const [guests, setGuests] = useState(2);
  const [seatingPreference, setSeatingPreference] = useState("The Main Room (Olive Lounge)");
  const [occasion, setOccasion] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState<ConfirmedReservation | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName,
          guestPhone,
          date,
          timeSlot,
          guests,
          seatingPreference,
          occasion,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit reservation request.");
        setSubmitting(false);
        return;
      }
      setConfirmed(data.reservation);
    } catch {
      setError("Network error while sending request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const whatsAppBookingText = confirmed
    ? `Hello ${brandName}, I requested a table reservation.\n\nRef: ${confirmed.referenceCode}\nName: ${confirmed.guestName}\nDate: ${formatEventDate(confirmed.date)} at ${confirmed.timeSlot}\nGuests: ${confirmed.guests}\nSeating: ${confirmed.seatingPreference}${confirmed.occasion ? `\nOccasion: ${confirmed.occasion}` : ""}${confirmed.message ? `\nNote: ${confirmed.message}` : ""}`
    : "";

  return (
    <section
      id="reserve"
      className="grid grid-cols-1 lg:grid-cols-12 min-h-[760px] bg-cream border-t border-espresso/10"
    >
      {/* LEFT: Full-Bleed Architectural Dining Room Photograph */}
      <div className="relative lg:col-span-5 min-h-[420px] lg:min-h-full overflow-hidden bg-espresso flex flex-col justify-between p-8 sm:p-12 text-cream">
        <img
          src="/images/eloura/terracotta-palms.jpg"
          alt="Elóura Terracotta & Palms"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-burgundy-deep/55 via-burgundy-deep/35 to-burgundy-deep/90" />

        <div className="relative z-10">
          <p className="text-[10px] uppercase tracking-[0.34em] text-champagne">
            Table Concierge
          </p>
        </div>

        <div className="relative z-10 space-y-5 max-w-sm">
          <BlurText
            as="h2"
            text="A table held for you — no prepayment."
            className="font-display text-4xl sm:text-5xl font-light leading-[1.03]"
          />
          <p className="text-xs sm:text-sm text-cream/80 font-light leading-relaxed">
            Share your date and seating preference. Our host desk replies personally on WhatsApp or phone to confirm.
          </p>

          <div className="pt-4 border-t border-cream/20 space-y-1.5 text-xs text-cream/80">
            <p>{hours}</p>
            <p className="text-cream/65">{address}</p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Magnet strength={0.18}>
              <a
                href={buildWhatsAppUrl(
                  whatsappNumber,
                  `Hello ${brandName}, I would like to reserve a table.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-olive hover:bg-sage text-cream text-[10px] uppercase tracking-[0.24em] px-6 py-3 rounded-full transition"
              >
                WhatsApp Desk
              </a>
            </Magnet>
            <Magnet strength={0.18}>
              <a
                href={`tel:${phone.replace(/\s+/g, "")}`}
                className="inline-block border border-cream/35 hover:border-champagne text-cream text-[10px] uppercase tracking-[0.24em] px-6 py-3 rounded-full transition"
              >
                {phone}
              </a>
            </Magnet>
          </div>
        </div>
      </div>

      {/* RIGHT: Serene Open Cotton-Paper Reservation Ledger */}
      <div className="lg:col-span-7 flex items-center justify-center px-6 sm:px-14 lg:px-20 py-16 sm:py-24 bg-cream text-espresso">
        <div className="w-full max-w-xl">
          {confirmed ? (
            <div className="space-y-7 text-center py-6">
              <FiligreeDivider className="w-28 h-5 text-champagne mx-auto" />
              <p className="text-[10px] uppercase tracking-[0.3em] text-olive font-medium">
                Request Received · {confirmed.referenceCode}
              </p>
              <h3 className="font-display text-4xl sm:text-5xl font-light text-espresso">
                We&apos;ll confirm shortly, {confirmed.guestName}.
              </h3>
              <p className="text-sm text-taupe font-light leading-relaxed max-w-md mx-auto">
                Our desk has logged your table request and will message or call{" "}
                <strong className="text-espresso font-medium">{confirmed.guestPhone}</strong>.
              </p>

              <div className="border-y border-espresso/12 py-6 grid grid-cols-2 sm:grid-cols-3 gap-5 text-xs text-left">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-taupe">Date</p>
                  <p className="font-medium mt-1">{formatEventDate(confirmed.date)}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-taupe">Time</p>
                  <p className="font-medium mt-1">{confirmed.timeSlot}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-taupe">Party</p>
                  <p className="font-medium mt-1">{confirmed.guests} Guests</p>
                </div>
                <div className="col-span-2 sm:col-span-3">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-taupe">Area</p>
                  <p className="font-medium mt-1">{confirmed.seatingPreference}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <a
                  href={buildWhatsAppUrl(whatsappNumber, whatsAppBookingText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-olive hover:opacity-90 text-cream text-[10px] uppercase tracking-[0.24em] px-8 py-4 rounded-full transition"
                >
                  Send on WhatsApp Now
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmed(null);
                    setGuestName("");
                    setGuestPhone("");
                    setOccasion("");
                    setMessage("");
                  }}
                  className="text-[10px] uppercase tracking-[0.24em] text-taupe hover:text-espresso px-4 py-3"
                >
                  New Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7">
              <div>
                <p className="text-[10px] uppercase tracking-[0.32em] text-terracotta mb-2">
                  Online Booking · Zero Advance Payment
                </p>
                <h3 className="font-display text-4xl sm:text-5xl font-light text-espresso">
                  Request a Table
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.24em] text-taupe mb-2">
                    Your Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Full name"
                    className="w-full bg-transparent border-b border-espresso/22 py-2.5 text-sm focus:outline-none focus:border-terracotta transition"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.24em] text-taupe mb-2">
                    Phone / WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="+91 98200 12345"
                    className="w-full bg-transparent border-b border-espresso/22 py-2.5 text-sm focus:outline-none focus:border-terracotta transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.24em] text-taupe mb-2">
                    Date *
                  </label>
                  <input
                    required
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-transparent border-b border-espresso/22 py-2.5 text-sm focus:outline-none focus:border-terracotta transition"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.24em] text-taupe mb-2">
                    Time *
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full bg-cream border-b border-espresso/22 py-2.5 text-sm focus:outline-none focus:border-terracotta transition"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.24em] text-taupe mb-2">
                    Guests *
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full bg-cream border-b border-espresso/22 py-2.5 text-sm focus:outline-none focus:border-terracotta transition"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.24em] text-taupe mb-2">
                    Seating Area
                  </label>
                  <select
                    value={seatingPreference}
                    onChange={(e) => setSeatingPreference(e.target.value)}
                    className="w-full bg-cream border-b border-espresso/22 py-2.5 text-sm focus:outline-none focus:border-terracotta transition"
                  >
                    {SEATING_ZONES.map((z) => (
                      <option key={z} value={z}>
                        {z}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.24em] text-taupe mb-2">
                    Occasion (Optional)
                  </label>
                  <input
                    type="text"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    placeholder="Dinner, Birthday, Celebration"
                    className="w-full bg-transparent border-b border-espresso/22 py-2.5 text-sm focus:outline-none focus:border-terracotta transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.24em] text-taupe mb-2">
                  Note for the Host Desk (Optional)
                </label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Jain preferences, allergies, or seating corner..."
                  className="w-full bg-transparent border-b border-espresso/22 py-2.5 text-sm focus:outline-none focus:border-terracotta transition"
                />
              </div>

              {error && (
                <p className="text-xs text-terracotta border-l-2 border-terracotta pl-3 py-1">
                  {error}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-burgundy hover:bg-terracotta disabled:opacity-50 text-cream py-4 rounded-full text-[11px] uppercase tracking-[0.26em] font-medium transition"
                >
                  {submitting ? "Sending Request..." : "Request Reservation"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
