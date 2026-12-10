import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSiteContent } from "@/lib/cms";
import { Navbar } from "@/components/Navbar";
import { EventsSection } from "@/components/EventsSection";
import { OrderBagDrawer } from "@/components/OrderBagDrawer";

export const dynamic = "force-dynamic";

export default async function EventsPage() {
  const [content, events] = await Promise.all([
    getSiteContent(),
    prisma.event.findMany({
      where: { isPublished: true },
      orderBy: [{ isFeatured: "desc" }, { date: "asc" }],
      include: { tiers: { orderBy: { sortOrder: "asc" } } },
    }),
  ]);

  return (
    <div className="min-h-screen bg-burgundy text-cream">
      <Navbar
        brandName={content.brandName}
        announcementText={content.announcementText}
        theme="dark"
      />

      <div className="pt-14">
        <EventsSection events={events} whatsappNumber={content.whatsappNumber} />
      </div>

      <footer className="border-t border-cream/12 py-10 px-6 text-center text-[11px] uppercase tracking-[0.24em] text-champagne">
        <Link href="/" className="hover:text-cream transition">
          ← Back to {content.brandName}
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
