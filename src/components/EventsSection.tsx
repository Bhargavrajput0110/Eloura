"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Ticket } from "lucide-react";
import { formatInr } from "@/lib/format";
import { TicketBookingModal, type EventDTO } from "./TicketBookingModal";

interface EventsSectionProps {
  events: EventDTO[];
  whatsappNumber: string;
}

function parseDateParts(dateStr: string) {
  const d = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(d.getTime())) {
    return { dayNum: "--", monthShort: "TBA", weekday: "EVENING" };
  }
  const dayNum = String(d.getDate()).padStart(2, "0");
  const monthShort = d.toLocaleDateString("en-US", { month: "short" }).toUpperCase();
  const weekday = d.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
  return { dayNum, monthShort, weekday };
}

function parseHighlights(raw: string): string[] {
  try {
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr.slice(0, 3) : [];
  } catch {
    return [];
  }
}

export function EventsSection({ events, whatsappNumber }: EventsSectionProps) {
  const [bookingEvent, setBookingEvent] = useState<EventDTO | null>(null);

  return (
    <section
      id="events"
      className="relative py-24 sm:py-34 px-6 sm:px-12 bg-[#2B0A0F] text-cream overflow-hidden border-t border-champagne/18"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Supper-Club Programme Masthead */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 mb-14 border-b border-champagne/20">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.34em] text-champagne">
              <span>04</span>
              <span className="w-8 h-px bg-champagne/50" />
              <span>Ticketed Supper Club &amp; Vinyl Programme</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-cream leading-tight">
              After-dark <span className="text-champagne">listening sessions</span>{" "}
              &amp; long-table suppers.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[10px] uppercase tracking-[0.26em]">
            <span className="text-cream/60">Instant QR E-Ticket · Door Scan</span>
            <Link
              href="/events"
              className="inline-flex items-center gap-1.5 text-champagne hover:text-cream border-b border-champagne/40 pb-1 transition"
            >
              Season Calendar <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {events.length === 0 ? (
          <div className="border border-champagne/20 p-14 text-center max-w-xl mx-auto">
            <p className="font-display text-3xl text-cream">Next season releasing soon.</p>
          </div>
        ) : (
          /* Tactile Perforated Horizontal Supper-Club Passes (Zero Repeated Room Arch Photo) */
          <div className="space-y-6">
            {events.map((ev, idx) => {
              const { dayNum, monthShort, weekday } = parseDateParts(ev.date);
              const minPrice = ev.tiers.length
                ? Math.min(...ev.tiers.map((t) => t.price))
                : 0;
              const totalCap = ev.tiers.reduce((s, t) => s + t.capacity, 0);
              const totalSold = ev.tiers.reduce((s, t) => s + t.soldCount, 0);
              const remaining = Math.max(0, totalCap - totalSold);
              const fillPct =
                totalCap > 0 ? Math.min(100, Math.round((totalSold / totalCap) * 100)) : 0;
              const highlights = parseHighlights(ev.highlights);

              return (
                <article
                  key={ev.id}
                  className="relative rounded-3xl overflow-hidden bg-[#1E060A] border border-champagne/22 hover:border-champagne/55 transition-colors group"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* LEFT STUB (2 Cols): Monumental Date Numeral */}
                    <div className="lg:col-span-2 p-6 sm:p-8 flex lg:flex-col items-baseline lg:items-center justify-between lg:justify-center border-b lg:border-b-0 lg:border-r border-dashed border-champagne/25 relative">
                      {/* Ticket Punch-Out Semicircles on Desktop */}
                      <span
                        aria-hidden="true"
                        className="hidden lg:block absolute -top-3 -right-3 w-6 h-6 rounded-full bg-[#2B0A0F] border-b border-champagne/25"
                      />
                      <span
                        aria-hidden="true"
                        className="hidden lg:block absolute -bottom-3 -right-3 w-6 h-6 rounded-full bg-[#2B0A0F] border-t border-champagne/25"
                      />

                      <span className="text-[9px] uppercase tracking-[0.32em] text-champagne/75">
                        NO. 0{idx + 1}
                      </span>
                      <div className="text-right lg:text-center lg:my-2">
                        <span className="block font-display text-5xl sm:text-6xl font-light text-cream leading-none">
                          {dayNum}
                        </span>
                        <span className="block text-[10px] uppercase tracking-[0.3em] text-champagne mt-1.5">
                          {monthShort} · {weekday}
                        </span>
                      </div>
                      <span className="hidden lg:block text-[9px] uppercase tracking-[0.24em] text-cream/50">
                        {ev.startTime}
                      </span>
                    </div>

                    {/* CENTER BILL (7 Cols): Programme Typography & Highlights */}
                    <div className="lg:col-span-7 p-6 sm:p-8 lg:px-10 flex flex-col justify-between space-y-5">
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-3 text-[9px] uppercase tracking-[0.28em]">
                          <span className="px-2.5 py-1 bg-champagne/12 border border-champagne/30 text-champagne">
                            {ev.category}
                          </span>
                          <span className="text-cream/65">{ev.zone}</span>
                          <span className="text-cream/40">·</span>
                          <span className="text-cream/65">
                            {ev.startTime} – {ev.endTime}
                          </span>
                        </div>

                        <h3 className="font-display text-3xl sm:text-4xl font-light text-cream group-hover:text-champagne transition-colors leading-tight">
                          <Link href={`/events/${ev.slug}`}>{ev.title}</Link>
                        </h3>

                        <p className="text-xs sm:text-sm text-cream/70 font-light leading-relaxed max-w-2xl">
                          {ev.subtitle}
                        </p>
                      </div>

                      {highlights.length > 0 && (
                        <div className="flex flex-wrap gap-x-6 gap-y-1.5 pt-3 border-t border-cream/10 text-[11px] text-cream/60 font-light">
                          {highlights.map((h) => (
                            <span key={h} className="inline-flex items-center gap-2">
                              <span className="w-1 h-1 rounded-full bg-champagne" />
                              {h}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* RIGHT STUB (3 Cols): Inventory Meter & Instant Pass Booking */}
                    <div className="lg:col-span-3 p-6 sm:p-8 bg-black/25 border-t lg:border-t-0 lg:border-l border-dashed border-champagne/25 flex flex-col justify-between gap-5">
                      <div className="space-y-2">
                        <div className="flex items-baseline justify-between">
                          <span className="text-[9px] uppercase tracking-[0.26em] text-cream/55">
                            Guest Pass
                          </span>
                          <span className="font-display text-2xl sm:text-3xl text-champagne">
                            {formatInr(minPrice)}
                          </span>
                        </div>

                        {/* Subtle Capacity Bar */}
                        <div className="w-full h-1 bg-white/10 overflow-hidden">
                          <div
                            className="h-full bg-champagne transition-all"
                            style={{ width: `${fillPct}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-cream/55">
                          <span>
                            {remaining > 0 ? `${remaining} passes open` : "Allocation Full"}
                          </span>
                          <span>{ev.tiers.length} Tiers</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2.5">
                        <button
                          type="button"
                          disabled={remaining === 0}
                          onClick={() => setBookingEvent(ev)}
                          className="w-full inline-flex items-center justify-center gap-2 bg-cream hover:bg-champagne disabled:opacity-40 text-burgundy-deep text-[10px] uppercase tracking-[0.26em] font-medium py-3.5 px-5 transition"
                        >
                          <Ticket className="w-3.5 h-3.5" />
                          {remaining === 0 ? "Sold Out" : "Issue QR Pass"}
                        </button>
                        <Link
                          href={`/events/${ev.slug}`}
                          className="w-full text-center text-[9px] uppercase tracking-[0.26em] text-cream/70 hover:text-champagne py-1.5 transition"
                        >
                          Full Programme &amp; Dress Code →
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {bookingEvent && (
        <TicketBookingModal
          event={bookingEvent}
          whatsappNumber={whatsappNumber}
          onClose={() => setBookingEvent(null)}
        />
      )}
    </section>
  );
}
