import Link from "next/link";
import { getSiteContent } from "@/lib/cms";
import { getPublicEvents, getPublicMenuCategories } from "@/lib/public-data";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { EditorialManifesto } from "@/components/EditorialManifesto";
import { SpacesGallery } from "@/components/SpacesGallery";
import { MenuSection } from "@/components/MenuSection";
import { EventsSection } from "@/components/EventsSection";
import { ReservationSection } from "@/components/ReservationSection";
import { OrderBagDrawer } from "@/components/OrderBagDrawer";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [content, categories, events] = await Promise.all([
    getSiteContent(),
    getPublicMenuCategories(),
    getPublicEvents(),
  ]);

  return (
    <div className="min-h-screen bg-limestone text-espresso">
      <Navbar brandName={content.brandName} announcementText={content.announcementText} />

      {/* I. FULL-BLEED CANDLELIT CINEMA HERO */}
      <HeroSection content={content} events={events} />

      {/* II. WARM LIMESTONE ASYMMETRIC MAGAZINE MANIFESTO & 3-KITCHEN INDEX */}
      <EditorialManifesto content={content} />

      {/* III. DEEP ESPRESSO DARKROOM ARCHITECTURAL DIPTYCH & MATERIAL PALETTE */}
      <SpacesGallery spaces={content.spaces} />

      {/* IV. CRISP COTTON CREAM STICKY PLATE STAGE & FINE-DINING DOTTED LEDGER */}
      <MenuSection categories={categories} />

      {/* V. OXBLOOD PERFORATED SUPPER-CLUB & VINYL TICKET PASSES */}
      <EventsSection events={events} whatsappNumber={content.whatsappNumber} />

      {/* VI. WARM SAND ENGRAVED CONCIERGE GUESTBOOK POSTCARD */}
      <ReservationSection
        brandName={content.brandName}
        phone={content.phone}
        whatsappNumber={content.whatsappNumber}
        hours={content.hours}
        address={content.address}
      />

      {/* VII. DEEP BURGUNDY ARCHITECTURAL COLOPHON FOOTER */}
      <footer className="relative bg-burgundy-deep text-cream pt-24 pb-12 px-6 sm:px-12 overflow-hidden">
        <div className="max-w-[1380px] mx-auto pb-16 border-b border-champagne/18 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.34em] text-champagne">
              {content.tagline}
            </p>
            <p className="font-display text-3xl sm:text-4xl font-light text-cream/90 leading-snug max-w-sm">
              All-day vegetarian dining, Indian classics &amp; specialty coffee in{" "}
              {content.city}.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm text-cream/75 font-light">
            <p className="text-[10px] uppercase tracking-[0.28em] text-champagne mb-4">
              Visit
            </p>
            <p className="text-cream">{content.address}</p>
            <p>{content.hours}</p>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-xs uppercase tracking-[0.24em] text-cream/75">
            <p className="text-[10px] tracking-[0.28em] text-champagne mb-4">
              Navigate
            </p>
            <p>
              <Link href="/menu" className="hover:text-champagne transition">
                Bound Menu
              </Link>
            </p>
            <p>
              <Link href="/order" className="hover:text-champagne transition">
                Order Counter
              </Link>
            </p>
            <p>
              <Link href="/events" className="hover:text-champagne transition">
                Season Events
              </Link>
            </p>
            <p>
              <Link href="/#reserve" className="hover:text-champagne transition">
                Hold a Table
              </Link>
            </p>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-sm text-cream/75 font-light">
            <p className="text-[10px] uppercase tracking-[0.28em] text-champagne mb-4">
              Concierge
            </p>
            <p>
              <a
                href={`tel:${content.phone.replace(/\s+/g, "")}`}
                className="text-cream hover:text-champagne transition"
              >
                {content.phone}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${content.email}`}
                className="hover:text-champagne transition"
              >
                {content.email}
              </a>
            </p>
            <p>
              <a
                href={content.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-champagne transition"
              >
                {content.instagramHandle}
              </a>
            </p>
          </div>
        </div>

        {/* Monumental Edge-to-Edge Editorial Wordmark */}
        <div className="max-w-[1380px] mx-auto py-10 text-center select-none">
          <p className="font-display text-[17vw] sm:text-[13vw] lg:text-[11rem] leading-none tracking-[0.22em] font-light text-cream/95">
            {content.brandName}
          </p>
        </div>

        <div className="max-w-[1380px] mx-auto pt-6 border-t border-cream/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] tracking-[0.24em] uppercase text-cream/55">
          <p>
            © {new Date().getFullYear()} {content.brandName} Hospitality
          </p>
          <Link href="/admin" className="hover:text-champagne transition">
            Admin &amp; CMS Desk
          </Link>
        </div>
      </footer>

      <OrderBagDrawer
        brandName={content.brandName}
        whatsappNumber={content.whatsappNumber}
        address={content.address}
      />
    </div>
  );
}
