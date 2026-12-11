"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { formatEventDate, formatInr } from "@/lib/format";
import { TicketBookingModal, type EventDTO } from "./TicketBookingModal";

interface HeroUpcomingEventCardProps {
  events: EventDTO[];
  whatsappNumber: string;
}

export function HeroUpcomingEventCard({
  events,
  whatsappNumber,
}: HeroUpcomingEventCardProps) {
  const [index, setIndex] = useState(0);
  const [bookingEvent, setBookingEvent] = useState<EventDTO | null>(null);

  if (!events || events.length === 0) return null;

  const current = events[index % events.length];
  const minPrice = current.tiers.length
    ? Math.min(...current.tiers.map((t) => t.price))
    : 0;
  const remaining = current.tiers.reduce(
    (s, t) => s + Math.max(0, t.capacity - t.soldCount),
    0
  );

  function prev() {
    setIndex((i) => (i - 1 + events.length) % events.length);
  }
  function next() {
    setIndex((i) => (i + 1) % events.length);
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
        className="w-full sm:w-[392px] bg-black/42 backdrop-blur-xl border border-white/15 rounded-2xl p-3.5 text-cream"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.2 }}
            className="flex items-stretch gap-3.5"
          >
            {/* Clean Event Image Thumbnail */}
            <Link
              href={`/events/${current.slug}`}
              className="w-22 h-26 rounded-xl overflow-hidden bg-white/5 border border-white/12 shrink-0 block"
            >
              <img
                src={current.coverImage}
                alt={current.title}
                className={`w-full h-full object-cover hover:scale-105 transition-transform duration-500 ${
                  current.coverImage.includes("bird-chandelier-bar")
                    ? "object-[50%_38%]"
                    : "object-center"
                }`}
              />
            </Link>

            {/* Right Column: Meta, Title & Monochrome Actions */}
            <div className="min-w-0 flex-1 flex flex-col justify-between py-0.5">
              <div>
                <div className="flex items-center justify-between gap-2 text-[9px] uppercase tracking-[0.24em] text-cream/65">
                  <span className="truncate">{formatEventDate(current.date)}</span>
                  {events.length > 1 && (
                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={prev}
                        aria-label="Previous event"
                        className="p-0.5 rounded-full hover:bg-white/12 text-cream/80 hover:text-cream transition"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={next}
                        aria-label="Next event"
                        className="p-0.5 rounded-full hover:bg-white/12 text-cream/80 hover:text-cream transition"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                <h3 className="font-display text-[21px] font-light text-cream leading-tight truncate mt-1">
                  <Link href={`/events/${current.slug}`} className="hover:opacity-80 transition">
                    {current.title}
                  </Link>
                </h3>
                <p className="text-[11px] text-cream/60 font-light mt-0.5 truncate">
                  {current.startTime} · From {formatInr(minPrice)}
                </p>
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={remaining === 0}
                  onClick={() => setBookingEvent(current)}
                  className="bg-cream hover:bg-white disabled:opacity-45 text-espresso text-[9px] uppercase tracking-[0.22em] font-medium px-3.5 py-1.5 rounded-full transition"
                >
                  {remaining === 0 ? "Sold Out" : "Book a Ticket"}
                </button>

                <Link
                  href={`/events/${current.slug}`}
                  className="inline-flex items-center gap-1 text-[9px] uppercase tracking-[0.22em] text-cream/80 hover:text-cream transition"
                >
                  View Event <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {bookingEvent && (
        <TicketBookingModal
          event={bookingEvent}
          whatsappNumber={whatsappNumber}
          onClose={() => setBookingEvent(null)}
        />
      )}
    </>
  );
}
