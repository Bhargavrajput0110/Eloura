import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSiteContent } from "@/lib/cms";
import { formatEventDate } from "@/lib/format";
import { Navbar } from "@/components/Navbar";
import { BotanicalBackdrop, FiligreeDivider } from "@/components/BotanicalBackdrop";
import { BlurText } from "@/components/reactbits/BlurText";
import { EventDetailBookingClient } from "@/components/EventDetailBookingClient";
import { OrderBagDrawer } from "@/components/OrderBagDrawer";

export const dynamic = "force-dynamic";

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [content, event] = await Promise.all([
    getSiteContent(),
    prisma.event.findUnique({
      where: { slug },
      include: { tiers: { orderBy: { sortOrder: "asc" } } },
    }),
  ]);

  if (!event || !event.isPublished) {
    notFound();
  }

  let highlights: string[] = [];
  try {
    const parsed = JSON.parse(event.highlights);
    if (Array.isArray(parsed)) highlights = parsed;
  } catch {
    highlights = [];
  }

  return (
    <div className="min-h-screen bg-burgundy text-cream relative overflow-hidden">
      <BotanicalBackdrop />

      <Navbar
        brandName={content.brandName}
        announcementText={content.announcementText}
        theme="dark"
      />

      <div className="relative z-10 pt-32 pb-28 max-w-[1220px] mx-auto px-6 sm:px-10">
        <Link
          href="/events"
          className="inline-block text-[10px] uppercase tracking-[0.28em] text-champagne hover:text-cream mb-10 transition"
        >
          ← All Upcoming Events
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="overflow-hidden arch-frame aspect-[16/11] border border-champagne/25 bg-espresso shadow-[0_32px_80px_-24px_rgba(12,3,5,0.8)]">
              <img
                src={event.coverImage}
                alt={event.title}
                className="w-full h-full object-cover object-[50%_70%]"
              />
            </div>

            <div className="space-y-4">
              <span className="inline-block border border-champagne/40 text-champagne text-[10px] uppercase tracking-[0.28em] px-4 py-1.5 rounded-full">
                {event.category}
              </span>
              <BlurText
                as="h1"
                text={event.title}
                className="font-display text-4xl sm:text-6xl font-light text-cream leading-[1.01]"
              />
              <FiligreeDivider className="w-28 h-5 text-champagne/80" />
              <p className="text-base text-cream/80 leading-relaxed font-light">
                {event.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 border-y border-champagne/20 py-6 text-xs">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-champagne">Date</p>
                <p className="font-medium text-cream mt-1">{formatEventDate(event.date)}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-champagne">Time</p>
                <p className="font-medium text-cream mt-1">
                  {event.startTime} – {event.endTime}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-champagne">Space</p>
                <p className="font-medium text-cream mt-1">{event.zone}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-champagne">Dress Code</p>
                <p className="font-medium text-cream mt-1">{event.dressCode}</p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.28em] text-champagne">About the Evening</p>
              <p className="text-sm sm:text-base text-cream/80 leading-relaxed font-light">
                {event.description}
              </p>
            </div>

            {highlights.length > 0 && (
              <div className="bg-burgundy-deep/65 rounded-[24px] border border-champagne/20 p-7 space-y-3">
                <p className="text-[10px] uppercase tracking-[0.28em] text-champagne">
                  What&apos;s Included
                </p>
                <ul className="space-y-2.5 text-sm text-cream/85 font-light">
                  {highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-champagne">—</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <EventDetailBookingClient
              event={event}
              whatsappNumber={content.whatsappNumber}
            />
          </div>
        </div>
      </div>

      <OrderBagDrawer
        brandName={content.brandName}
        whatsappNumber={content.whatsappNumber}
        address={content.address}
      />
    </div>
  );
}
