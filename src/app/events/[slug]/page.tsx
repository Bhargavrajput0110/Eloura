import { notFound } from "next/navigation";
import Link from "next/link";
import { getSiteContent } from "@/lib/cms";
import { getPublicEvents } from "@/lib/public-data";
import { formatEventDate } from "@/lib/format";
import { Navbar } from "@/components/Navbar";
import { EventDetailBookingClient } from "@/components/EventDetailBookingClient";
import { OrderBagDrawer } from "@/components/OrderBagDrawer";

export const dynamic = "force-dynamic";

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [content, events] = await Promise.all([
    getSiteContent(),
    getPublicEvents(),
  ]);

  const event = events.find((e) => e.slug === slug);
  if (!event) {
    notFound();
  }

  let highlights: string[] = [];
  try {
    const parsed = JSON.parse(event.highlights);
    if (Array.isArray(parsed)) highlights = parsed;
  } catch {
    highlights = [];
  }

  const cropPos = event.coverImage.includes("bird-chandelier-bar")
    ? "object-[50%_36%]"
    : "object-[50%_55%]";

  return (
    <div className="min-h-screen bg-[#2B0A0F] text-cream relative overflow-hidden">
      <Navbar
        brandName={content.brandName}
        announcementText={content.announcementText}
        theme="dark"
      />

      <div className="relative z-10 pt-32 pb-28 max-w-[1260px] mx-auto px-6 sm:px-10">
        <Link
          href="/events"
          className="inline-block text-[10px] uppercase tracking-[0.28em] text-champagne hover:text-cream mb-10 transition"
        >
          ← Back to Season Programme
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="overflow-hidden aspect-[16/10] border border-champagne/25 bg-black/40">
              <img
                src={event.coverImage}
                alt={event.title}
                className={`w-full h-full object-cover ${cropPos}`}
              />
            </div>

            <div className="space-y-4">
              <span className="inline-block border border-champagne/40 text-champagne text-[10px] uppercase tracking-[0.28em] px-3.5 py-1">
                {event.category}
              </span>
              <h1 className="font-display text-4xl sm:text-6xl font-light text-cream leading-[0.98]">
                {event.title}
              </h1>
              <p className="text-base text-cream/75 leading-relaxed font-light">
                {event.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 border-y border-champagne/20 py-6 text-xs">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-champagne">
                  Date
                </p>
                <p className="font-medium text-cream mt-1">
                  {formatEventDate(event.date)}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-champagne">
                  Hours
                </p>
                <p className="font-medium text-cream mt-1">
                  {event.startTime} – {event.endTime}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-champagne">
                  Zone
                </p>
                <p className="font-medium text-cream mt-1">{event.zone}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-champagne">
                  Attire
                </p>
                <p className="font-medium text-cream mt-1">{event.dressCode}</p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.28em] text-champagne">
                Evening Notes
              </p>
              <p className="text-sm sm:text-base text-cream/80 leading-relaxed font-light">
                {event.description}
              </p>
            </div>

            {highlights.length > 0 && (
              <div className="bg-[#1B0609] border border-champagne/22 p-7 space-y-3">
                <p className="text-[10px] uppercase tracking-[0.28em] text-champagne">
                  Included With Admission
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
