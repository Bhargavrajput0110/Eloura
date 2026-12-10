"use client";

import { useState } from "react";
import { formatInr } from "@/lib/format";
import { SpotlightCard } from "./reactbits/SpotlightCard";
import { Magnet } from "./reactbits/Magnet";
import { TicketBookingModal, type EventDTO } from "./TicketBookingModal";

export function EventDetailBookingClient({
  event,
  whatsappNumber,
}: {
  event: EventDTO;
  whatsappNumber: string;
}) {
  const [open, setOpen] = useState(false);

  const totalRemaining = event.tiers.reduce(
    (sum, t) => sum + Math.max(0, t.capacity - t.soldCount),
    0
  );

  return (
    <>
      <SpotlightCard
        spotlightColor="rgba(201, 172, 130, 0.2)"
        className="bg-cream text-espresso border border-champagne/30 rounded-[28px] p-7 sm:p-8 shadow-[0_30px_80px_-24px_rgba(12,3,5,0.75)]"
      >
        <div className="space-y-6">
          <div className="pb-4 border-b border-espresso/12">
            <p className="text-[10px] uppercase tracking-[0.28em] text-terracotta">
              Event Passes
            </p>
            <h3 className="font-display text-3xl text-espresso mt-1">Select Your Tier</h3>
          </div>

          <div className="space-y-3">
            {event.tiers.map((tier) => {
              const left = Math.max(0, tier.capacity - tier.soldCount);
              return (
                <div
                  key={tier.id}
                  className="p-4 rounded-2xl bg-limestone/80 border border-espresso/10 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="font-medium text-sm text-espresso">{tier.name}</p>
                    <p className="text-xs text-taupe mt-0.5 font-light">{tier.description}</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-olive mt-1.5">
                      {left > 0 ? `${left} left` : "Sold Out"}
                    </p>
                  </div>
                  <span className="font-display text-2xl text-espresso shrink-0">
                    {formatInr(tier.price)}
                  </span>
                </div>
              );
            })}
          </div>

          <Magnet strength={0.16} className="w-full">
            <button
              type="button"
              disabled={totalRemaining === 0}
              onClick={() => setOpen(true)}
              className="w-full bg-terracotta hover:bg-terracotta-deep disabled:opacity-45 text-cream py-4 rounded-full text-[11px] uppercase tracking-[0.24em] font-medium transition"
            >
              {totalRemaining === 0 ? "Sold Out" : "Book a Ticket"}
            </button>
          </Magnet>

          <p className="text-[11px] text-taupe text-center font-light">
            Instant QR entry pass · Pay at Host Desk option available
          </p>
        </div>
      </SpotlightCard>

      {open && (
        <TicketBookingModal
          event={event}
          whatsappNumber={whatsappNumber}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
