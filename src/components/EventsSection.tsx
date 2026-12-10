"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { formatInr, formatEventDate } from "@/lib/format";
import { BotanicalBackdrop, FiligreeDivider } from "./BotanicalBackdrop";
import { BlurText } from "./reactbits/BlurText";
import { ShinyText } from "./reactbits/ShinyText";
import { Magnet } from "./reactbits/Magnet";
import { TicketBookingModal, type EventDTO } from "./TicketBookingModal";

interface EventsSectionProps {
  events: EventDTO[];
  whatsappNumber: string;
}

export function EventsSection({ events, whatsappNumber }: EventsSectionProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [bookingEvent, setBookingEvent] = useState<EventDTO | null>(null);

  const featured = events[selectedIdx] ?? events[0];

  return (
    <section
      id="events"
      className="relative py-24 sm:py-36 px-6 sm:px-12 bg-burgundy text-cream overflow-hidden"
    >
      <BotanicalBackdrop />

      <div className="relative z-10 max-w-[1360px] mx-auto">
        {/* Editorial Asymmetric Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 mb-14 border-b border-champagne/18">
          <div>
            <ShinyText
              text="THE EVENING CALENDAR"
              variant="light"
              className="text-[10px] uppercase tracking-[0.34em] mb-4"
            />
            <BlurText
              as="h2"
              text="Evenings, Vinyl & Supper Nights."
              className="font-display text-4xl sm:text-6xl font-light text-cream leading-[1.01]"
            />
          </div>
          <div className="lg:text-right space-y-2">
            <p className="text-sm text-cream/70 font-light max-w-sm lg:ml-auto">
              Select an evening to preview details, explore pass tiers, or book your instant QR e-ticket.
            </p>
            <Link
              href="/events"
              className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.26em] text-champagne hover:text-cream transition"
            >
              Open Full Calendar <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {events.length === 0 || !featured ? (
          <div className="border border-champagne/20 rounded-2xl p-14 text-center max-w-xl mx-auto">
            <p className="font-display text-3xl text-cream">Next calendar releasing soon.</p>
          </div>
        ) : (
          /* Editorial Split Poster Stage (Zero generic 3-card grid!) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* LEFT: Live Arched Editorial Poster for Selected Event */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={featured.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <div className="overflow-hidden arch-frame aspect-[3/4] border border-champagne/25 bg-espresso relative shadow-[0_32px_80px_-24px_rgba(12,3,5,0.8)]">
                    <img
                      src={featured.coverImage}
                      alt={featured.title}
                      className="w-full h-full object-cover object-[50%_70%]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/90 via-burgundy-deep/20 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8 text-center">
                      <span className="inline-block text-[9px] uppercase tracking-[0.3em] text-champagne border border-champagne/40 px-3.5 py-1 rounded-full mb-3">
                        {featured.category}
                      </span>
                      <h3 className="font-display text-3xl sm:text-4xl font-light text-cream leading-tight">
                        {featured.title}
                      </h3>
                      <p className="text-xs text-cream/80 mt-2">
                        {formatEventDate(featured.date)} · {featured.startTime} – {featured.endTime}
                      </p>
                      <FiligreeDivider className="w-24 h-4 text-champagne/75 mx-auto my-4" />
                      <div className="flex items-center justify-center gap-3">
                        <Link
                          href={`/events/${featured.slug}`}
                          className="border border-cream/35 hover:border-champagne hover:text-champagne text-cream text-[10px] uppercase tracking-[0.22em] px-5 py-2.5 rounded-full transition"
                        >
                          View Event
                        </Link>
                        <Magnet strength={0.18}>
                          <button
                            type="button"
                            onClick={() => setBookingEvent(featured)}
                            className="bg-terracotta hover:bg-sienna text-cream text-[10px] uppercase tracking-[0.22em] font-medium px-6 py-2.5 rounded-full transition"
                          >
                            Book a Ticket
                          </button>
                        </Magnet>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* RIGHT: Interactive Editorial Calendar Programme List */}
            <div className="lg:col-span-7 divide-y divide-champagne/18 border-y border-champagne/18">
              {events.map((ev, idx) => {
                const isSelected = idx === selectedIdx;
                const minPrice = ev.tiers.length
                  ? Math.min(...ev.tiers.map((t) => t.price))
                  : 0;
                const remaining = ev.tiers.reduce(
                  (sum, t) => sum + Math.max(0, t.capacity - t.soldCount),
                  0
                );

                return (
                  <div
                    key={ev.id}
                    onMouseEnter={() => setSelectedIdx(idx)}
                    onClick={() => setSelectedIdx(idx)}
                    className={`py-7 sm:py-8 px-4 sm:px-6 transition-colors cursor-pointer ${
                      isSelected ? "bg-burgundy-deep/65" : "hover:bg-burgundy-deep/35"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.26em]">
                          <span className="text-champagne">0{idx + 1}</span>
                          <span className="text-blush">{formatEventDate(ev.date)}</span>
                          <span className="text-cream/55">· {ev.startTime}</span>
                          <span className="text-cream/55">· {ev.zone}</span>
                        </div>
                        <h3 className="font-display text-3xl sm:text-4xl font-light text-cream leading-snug">
                          {ev.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-cream/70 font-light max-w-lg leading-relaxed">
                          {ev.subtitle}
                        </p>
                      </div>

                      <div className="sm:text-right shrink-0 space-y-2">
                        <p className="font-display text-2xl text-champagne">
                          From {formatInr(minPrice)}
                        </p>
                        <p className="text-[10px] uppercase tracking-[0.22em] text-cream/55">
                          {remaining > 0 ? `${remaining} passes left` : "Sold Out"}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/events/${ev.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="border border-cream/25 hover:border-champagne hover:text-champagne text-cream text-[10px] uppercase tracking-[0.22em] px-5 py-2.5 rounded-full transition"
                      >
                        View Event
                      </Link>
                      <button
                        type="button"
                        disabled={remaining === 0}
                        onClick={(e) => {
                          e.stopPropagation();
                          setBookingEvent(ev);
                        }}
                        className="bg-terracotta hover:bg-sienna disabled:opacity-40 text-cream text-[10px] uppercase tracking-[0.22em] font-medium px-6 py-2.5 rounded-full transition"
                      >
                        {remaining === 0 ? "Sold Out" : "Book a Ticket"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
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
