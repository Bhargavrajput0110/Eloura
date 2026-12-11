"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, MessageCircle, Check, Clock } from "lucide-react";
import { buildWhatsAppUrl, formatEventDate } from "@/lib/format";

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
  "2:00 PM",
  "5:30 PM",
  "7:00 PM",
  "8:00 PM",
  "8:30 PM",
  "9:30 PM",
  "10:30 PM",
];

const SEATING_ZONES = [
  {
    name: "Candlelit Booth",
    detail: "Sage damask · 2–5 guests",
  },
  {
    name: "The Curved Bar",
    detail: "Bird-light canopy · 1–3 guests",
  },
  {
    name: "Velvet Long Table",
    detail: "Communal & celebrations · 6–20",
  },
  {
    name: "First Available",
    detail: "Host-curated table",
  },
];

const PARTY_SIZES = [2, 3, 4, 5, 6, 8, 10, 12];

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
  const [guests, setGuests] = useState(2);
  const [seatingPreference, setSeatingPreference] = useState("Candlelit Booth");
  const [occasion, setOccasion] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState<ConfirmedReservation | null>(null);

  useEffect(() => {
    setDate(new Date(Date.now() + 86400000).toISOString().split("T")[0]);
  }, []);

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
      className="py-24 sm:py-34 px-5 sm:px-10 bg-[#EADCCB] text-espresso border-t border-espresso/12"
    >
      <div className="max-w-[1260px] mx-auto">
        {/* Engraved Double-Border Physical Guestbook Postcard (Zero Repeated Room Photo) */}
        <div className="border border-espresso/22 p-2 sm:p-3 bg-cream/50 shadow-[0_32px_70px_-42px_rgba(36,22,18,0.45)]">
          <div className="bg-cream border border-espresso/15 grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT LEDGER (4 Cols): Concierge Desk Stamp & Direct Lines */}
            <div className="lg:col-span-4 p-8 sm:p-11 border-b lg:border-b-0 lg:border-r border-espresso/14 flex flex-col justify-between bg-limestone/55 space-y-10">
              <div className="space-y-5">
                <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.32em] text-terracotta">
                  <span>05 — Host Desk</span>
                  <span>No Prepayment</span>
                </div>

                <h2 className="font-display text-4xl sm:text-5xl font-light text-espresso leading-[1.02]">
                  Hold a table at{" "}
                  <span className="italic text-terracotta">{brandName}</span>.
                </h2>

                <p className="text-xs sm:text-[13px] text-taupe font-light leading-relaxed">
                  Select your preferred party size, evening seating, and zone. Our
                  concierge desk confirms personally via WhatsApp or telephone — zero
                  advance deposit required.
                </p>
              </div>

              <div className="space-y-6">
                <div className="border-y border-espresso/12 py-5 space-y-3 text-xs">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.26em] text-taupe">
                      Service Hours
                    </p>
                    <p className="text-espresso font-medium mt-0.5">{hours}</p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.26em] text-taupe">
                      Address
                    </p>
                    <p className="text-espresso/85 font-light mt-0.5">{address}</p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.26em] text-taupe">
                      Kitchen Note
                    </p>
                    <p className="text-olive font-medium mt-0.5">
                      100% Pure Vegetarian · Dedicated Jain Menu
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <Link
                    href="/waitlist"
                    className="inline-flex items-center justify-center gap-2 bg-burgundy hover:bg-terracotta text-cream text-[10px] uppercase tracking-[0.24em] py-3.5 px-5 transition"
                  >
                    <Clock className="w-3.5 h-3.5 text-champagne" />
                    At the Door? Join Live Waitlist
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      whatsappNumber,
                      `Hello ${brandName}, I would like to reserve a table.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-olive hover:bg-espresso text-cream text-[10px] uppercase tracking-[0.24em] py-3.5 px-5 transition"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Direct WhatsApp Concierge
                  </a>
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center justify-center gap-2 border border-espresso/22 hover:border-espresso text-espresso text-[10px] uppercase tracking-[0.24em] py-3 px-5 transition"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    {phone}
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT LEDGER (8 Cols): Tactile Chip & Pill Reservation Form */}
            <div className="lg:col-span-8 p-8 sm:p-12">
              {confirmed ? (
                <div className="h-full flex flex-col justify-center space-y-7 py-8 text-center max-w-lg mx-auto">
                  <div className="w-12 h-12 rounded-full bg-olive/15 text-olive mx-auto flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.32em] text-olive font-medium">
                    Logged at Host Desk · {confirmed.referenceCode}
                  </p>
                  <h3 className="font-display text-4xl sm:text-5xl font-light text-espresso">
                    See you soon, {confirmed.guestName}.
                  </h3>
                  <p className="text-xs sm:text-sm text-taupe font-light leading-relaxed">
                    Our host team has received your request and will reply on WhatsApp or
                    call <strong className="text-espresso">{confirmed.guestPhone}</strong>{" "}
                    shortly.
                  </p>

                  <div className="border-y border-espresso/12 py-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left text-xs">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.22em] text-taupe">
                        Date
                      </p>
                      <p className="font-medium mt-1">{formatEventDate(confirmed.date)}</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.22em] text-taupe">
                        Seating
                      </p>
                      <p className="font-medium mt-1">{confirmed.timeSlot}</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.22em] text-taupe">
                        Party
                      </p>
                      <p className="font-medium mt-1">{confirmed.guests} Guests</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.22em] text-taupe">
                        Zone
                      </p>
                      <p className="font-medium mt-1">{confirmed.seatingPreference}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                    <a
                      href={buildWhatsAppUrl(whatsappNumber, whatsAppBookingText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-olive hover:bg-espresso text-cream text-[10px] uppercase tracking-[0.24em] px-8 py-4 transition"
                    >
                      Send Request on WhatsApp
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
                      Book Another Table
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* 1. Party Size Tactile Pills */}
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.28em] text-taupe mb-3">
                      01 · Select Party Size
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {PARTY_SIZES.map((n) => {
                        const active = guests === n;
                        return (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setGuests(n)}
                            className={`w-12 h-11 text-xs font-medium border transition ${
                              active
                                ? "bg-burgundy text-cream border-burgundy"
                                : "bg-transparent text-espresso border-espresso/18 hover:border-terracotta"
                            }`}
                          >
                            {n === 12 ? "12+" : n}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Date & Time Slot Chips */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    <div className="md:col-span-4">
                      <label className="block text-[10px] uppercase tracking-[0.28em] text-taupe mb-3">
                        02 · Date *
                      </label>
                      <input
                        required
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-limestone/60 border border-espresso/20 px-3.5 py-2.5 text-xs text-espresso focus:outline-none focus:border-terracotta transition"
                      />
                    </div>

                    <div className="md:col-span-8">
                      <label className="block text-[10px] uppercase tracking-[0.28em] text-taupe mb-3">
                        03 · Preferred Seating Time
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        {TIME_SLOTS.map((slot) => {
                          const active = timeSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setTimeSlot(slot)}
                              className={`py-2.5 px-2 text-[11px] tracking-wide border transition ${
                                active
                                  ? "bg-espresso text-cream border-espresso"
                                  : "bg-transparent text-espresso/80 border-espresso/16 hover:border-terracotta"
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* 3. Architectural Seating Zone Cards */}
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.28em] text-taupe mb-3">
                      04 · Architectural Zone
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {SEATING_ZONES.map((zone) => {
                        const active = seatingPreference === zone.name;
                        return (
                          <button
                            key={zone.name}
                            type="button"
                            onClick={() => setSeatingPreference(zone.name)}
                            className={`p-3.5 text-left border transition flex items-center justify-between ${
                              active
                                ? "border-terracotta bg-blush-soft/35"
                                : "border-espresso/15 hover:border-espresso/40"
                            }`}
                          >
                            <div>
                              <p className="font-display text-xl text-espresso leading-tight">
                                {zone.name}
                              </p>
                              <p className="text-[11px] text-taupe font-light mt-0.5">
                                {zone.detail}
                              </p>
                            </div>
                            <span
                              className={`w-3.5 h-3.5 rounded-full border ${
                                active
                                  ? "border-terracotta bg-terracotta"
                                  : "border-espresso/25"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 4. Guest Contact Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-1">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.24em] text-taupe mb-1.5">
                        Guest Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Full name"
                        className="w-full bg-transparent border-b border-espresso/25 py-2 text-sm focus:outline-none focus:border-terracotta transition"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.24em] text-taupe mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        required
                        type="tel"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="+91 98200 12345"
                        className="w-full bg-transparent border-b border-espresso/25 py-2 text-sm focus:outline-none focus:border-terracotta transition"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.24em] text-taupe mb-1.5">
                        Occasion / Jain Note
                      </label>
                      <input
                        type="text"
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          setOccasion(e.target.value);
                        }}
                        placeholder="Birthday, Jain prep, allergies..."
                        className="w-full bg-transparent border-b border-espresso/25 py-2 text-sm focus:outline-none focus:border-terracotta transition"
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="text-xs text-terracotta border-l-2 border-terracotta pl-3 py-1">
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-[11px] text-taupe font-light">
                      Confirmed directly by our host desk via WhatsApp or call.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="bg-burgundy hover:bg-terracotta disabled:opacity-50 text-cream px-10 py-4 text-[10px] uppercase tracking-[0.28em] font-medium transition shrink-0"
                    >
                      {submitting ? "Logging Request..." : "Request Table Hold"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
