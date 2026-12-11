import Link from "next/link";
import { getSiteContent } from "@/lib/cms";
import { getPublicEvents } from "@/lib/public-data";
import { buildWhatsAppUrl } from "@/lib/format";
import { Navbar } from "@/components/Navbar";
import { EventsSection } from "@/components/EventsSection";
import { OrderBagDrawer } from "@/components/OrderBagDrawer";

export const dynamic = "force-dynamic";

export default async function EventsPage() {
  const [content, events] = await Promise.all([
    getSiteContent(),
    getPublicEvents(),
  ]);

  return (
    <div className="min-h-screen bg-[#2B0A0F] text-cream">
      <Navbar
        brandName={content.brandName}
        announcementText={content.announcementText}
        theme="dark"
      />

      {/* Editorial Supper Club Masthead */}
      <section className="pt-32 pb-8 px-6 sm:px-12 max-w-[1360px] mx-auto">
        <div className="border-b border-champagne/20 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="text-[10px] uppercase tracking-[0.34em] text-champagne">
              {content.brandName} Cultural Calendar · {content.city}
            </p>
            <h1 className="font-display text-5xl sm:text-7xl font-light text-cream leading-[0.95]">
              Supper Club &amp; <span className="italic text-champagne">Vinyl Nights</span>.
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-cream/70 max-w-sm font-light leading-relaxed">
            Every ticketed evening issues an instant scannable QR pass for seamless door
            check-in at our host desk.
          </p>
        </div>
      </section>

      <EventsSection events={events} whatsappNumber={content.whatsappNumber} />

      {/* Private Long-Table & Full-Room Buyout Strip */}
      <section className="px-6 sm:px-12 pb-24">
        <div className="max-w-[1360px] mx-auto border border-champagne/25 bg-[#190508] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <p className="text-[10px] uppercase tracking-[0.32em] text-champagne">
              Private Celebrations &amp; Buyouts
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-cream">
              Host a private 24-seat Velvet Long Table supper or vinyl sundowner.
            </h2>
            <p className="text-xs sm:text-sm text-cream/65 font-light leading-relaxed">
              Bespoke pure-vegetarian &amp; Jain tasting menus, custom botanical drink
              programs, and curated vinyl selectors for private gatherings.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              content.whatsappNumber,
              `Hello ${content.brandName}, I would like to inquire about hosting a private dinner or event buyout.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-champagne hover:bg-cream text-burgundy-deep text-[10px] uppercase tracking-[0.26em] font-medium px-8 py-4 transition shrink-0 text-center"
          >
            Inquire With Events Concierge
          </a>
        </div>
      </section>

      <footer className="bg-burgundy-deep border-t border-cream/12 py-10 px-6 text-center text-[11px] uppercase tracking-[0.24em] text-champagne">
        <Link href="/" className="hover:text-cream transition">
          ← Return to {content.brandName}
        </Link>
      </footer>

      <OrderBagDrawer
        brandName={content.brandName}
        whatsappNumber={content.whatsappNumber}
        address={content.address}
      />
    </div>
  );
}
