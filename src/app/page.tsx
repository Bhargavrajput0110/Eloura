import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSiteContent } from "@/lib/cms";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { SpacesGallery } from "@/components/SpacesGallery";
import { MenuSection } from "@/components/MenuSection";
import { EventsSection } from "@/components/EventsSection";
import { ReservationSection } from "@/components/ReservationSection";
import { OrderBagDrawer } from "@/components/OrderBagDrawer";
import { ScrollVelocity } from "@/components/reactbits/ScrollVelocity";
import { BounceCards } from "@/components/reactbits/BounceCards";
import { ExperiencesShowcase } from "@/components/ExperiencesShowcase";
import { BlurText } from "@/components/reactbits/BlurText";
import { ShinyText } from "@/components/reactbits/ShinyText";
import { FadeContent } from "@/components/reactbits/FadeContent";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [content, categories, events] = await Promise.all([
    getSiteContent(),
    prisma.menuCategory.findMany({
      orderBy: { sortOrder: "asc" },
      include: { items: { orderBy: { sortOrder: "asc" } } },
    }),
    prisma.event.findMany({
      where: { isPublished: true },
      orderBy: [{ isFeatured: "desc" }, { date: "asc" }],
      include: { tiers: { orderBy: { sortOrder: "asc" } } },
    }),
  ]);

  const experiencePillars = [
    {
      indexLabel: "01",
      text: "The All Day Table",
      subtitle: "Avocado Sourdough · Burrata Chaat · Wood Oven",
      description:
        "Toasted sourdough tartines, global chaat plates, handcrafted pasta, and wood-fired pizzas served from noon until late.",
      ctaLabel: "Explore Menu",
      link: "/menu",
      image: "/images/eloura/avocado-toast.jpg",
    },
    {
      indexLabel: "02",
      text: "The Indian Kitchen",
      subtitle: "72-Hour Paneer · Tandoor · Dal Bukhara",
      description:
        "Slow-marinated tandoori kebabs, aromatic shorbas, rich house gravies, and clay-oven breads with dedicated Jain options.",
      ctaLabel: "View Indian Menu",
      link: "/menu",
      image: "/images/eloura/terracotta-palms.jpg",
    },
    {
      indexLabel: "03",
      text: "Coffee & Wanderings",
      subtitle: "Elektra Espresso · Matcha Atelier · Coolers",
      description:
        "Pistachio lattes, ceremonial matcha pours, and sparkling botanical coolers crafted fresh to order at our curved bar.",
      ctaLabel: "Order Online",
      link: "/order",
      image: "/images/eloura/signature-cooler.jpg",
    },
    {
      indexLabel: "04",
      text: "Curated Evenings",
      subtitle: "Candlelit Booths · Vinyl Sundowners · Suppers",
      description:
        "Intimate candlelit booths, vinyl listening sessions, and ticketed communal suppers beneath the crimson canopy.",
      ctaLabel: "Upcoming Events",
      link: "/events",
      image: "/images/eloura/candlelit-lounge.jpg",
    },
  ];

  const bounceDeck = [
    { image: "/images/eloura/eloura-wall-sign.jpg", caption: "ELÓURA × Vellorea" },
    { image: "/images/eloura/avocado-toast.jpg", caption: "Avocado & Black Sesame" },
    { image: "/images/eloura/signature-cooler.jpg", caption: "Wanderings Coolers" },
    { image: "/images/eloura/forest-fungi-pizza.jpg", caption: "Forest & Fungi Pizza" },
  ];

  return (
    <div className="min-h-screen bg-limestone text-espresso">
      <Navbar brandName={content.brandName} announcementText={content.announcementText} />

      {/* 1. CINEMATIC PARALLAX HERO + MAGNET CTAS + SPOTLIGHT UPCOMING EVENTS */}
      <HeroSection content={content} events={events} />

      {/* 2. REACT BITS SCROLL-VELOCITY DUAL EDITORIAL TICKER */}
      <ScrollVelocity
        topRow={[
          "The All Day Table",
          "The Indian Kitchen",
          "Matcha Atelier",
          "Elektra Espresso",
          "Curated Evenings",
        ]}
        bottomRow={[
          "100% Pure Vegetarian",
          content.tagline,
          "Jain Options Available",
          "Pickup & Local Delivery",
          content.city,
        ]}
      />

      {/* 3. STORY SECTION WITH INTERACTIVE REACT BITS BOUNCE CARDS */}
      <section id="story" className="py-24 sm:py-36 px-5 sm:px-10 max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <FadeContent>
              <ShinyText
                text={content.storyEyebrow}
                variant="dark"
                className="text-[10px] uppercase tracking-[0.34em] font-medium"
              />
            </FadeContent>

            <BlurText
              as="h2"
              text={content.storyHeadline}
              className="font-display text-4xl sm:text-6xl font-light text-espresso leading-[1.03]"
            />

            <FadeContent delay={0.12}>
              <p className="text-sm sm:text-[15px] text-taupe leading-relaxed font-light max-w-xl mx-auto lg:mx-0">
                {content.storyBody}
              </p>
            </FadeContent>

            <FadeContent delay={0.2}>
              <blockquote className="border-l-2 border-terracotta pl-5 py-1 font-display italic text-2xl sm:text-[28px] text-walnut leading-snug text-left max-w-lg mx-auto lg:mx-0">
                &ldquo;{content.storyQuote}&rdquo;
              </blockquote>
            </FadeContent>

            <FadeContent delay={0.28}>
              <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-[11px] uppercase tracking-[0.24em]">
                <Link
                  href="/menu"
                  className="text-espresso border-b border-terracotta pb-1 hover:text-terracotta transition"
                >
                  Explore Full Menu
                </Link>
                <Link
                  href="/order"
                  className="text-taupe hover:text-espresso transition"
                >
                  Order Takeaway / Delivery →
                </Link>
              </div>
            </FadeContent>
          </div>

          <div className="lg:col-span-6">
            <FadeContent delay={0.15} blur={false}>
              <BounceCards items={bounceDeck} />
              <p className="text-center text-[10px] uppercase tracking-[0.28em] text-taupe mt-2">
                Hover or tap any card to explore the room
              </p>
            </FadeContent>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE EXPANDING PHOTO GALLERY (FOUR CHAPTERS) */}
      <ExperiencesShowcase brandName={content.brandName} items={experiencePillars} />

      {/* 5. 3D TILTED PINTERESTY SPACES GALLERY */}
      <SpacesGallery spaces={content.spaces} />

      {/* 6. SIMPLE COTTON-PAPER MENU & ORDERING */}
      <MenuSection categories={categories} />

      {/* 7. DEEP BURGUNDY SPOTLIGHT EVENTS GALLERY */}
      <EventsSection events={events} whatsappNumber={content.whatsappNumber} />

      {/* 8. TABLE RESERVATIONS POSTCARD (NO PAYMENT GATEWAY, WHATSAPP/PHONE) */}
      <ReservationSection
        brandName={content.brandName}
        phone={content.phone}
        whatsappNumber={content.whatsappNumber}
        hours={content.hours}
        address={content.address}
      />

      {/* 9. MONOLITHIC BURGUNDY EDITORIAL FOOTER */}
      <footer className="relative bg-burgundy-deep text-cream pt-24 pb-12 px-6 sm:px-12 overflow-hidden">
        <div className="max-w-[1360px] mx-auto pb-16 border-b border-champagne/18 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.34em] text-champagne">
              {content.tagline}
            </p>
            <p className="font-display text-3xl sm:text-4xl font-light text-cream/90 leading-snug max-w-sm">
              All-day vegetarian dining, Indian classics &amp; specialty coffee in {content.city}.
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
            <p><Link href="/menu" className="hover:text-champagne transition">Menu</Link></p>
            <p><Link href="/order" className="hover:text-champagne transition">Order Online</Link></p>
            <p><Link href="/events" className="hover:text-champagne transition">Events</Link></p>
            <p><Link href="/#reserve" className="hover:text-champagne transition">Reserve</Link></p>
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
              <a href={`mailto:${content.email}`} className="hover:text-champagne transition">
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
        <div className="max-w-[1360px] mx-auto py-10 text-center select-none">
          <p className="font-display text-[17vw] sm:text-[13vw] lg:text-[11rem] leading-none tracking-[0.22em] font-light text-cream/95">
            {content.brandName}
          </p>
        </div>

        <div className="max-w-[1360px] mx-auto pt-6 border-t border-cream/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] tracking-[0.24em] uppercase text-cream/55">
          <p>© {new Date().getFullYear()} {content.brandName} Hospitality</p>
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
