import Link from "next/link";
import { getSiteContent } from "@/lib/cms";
import { getPublicMenuCategories } from "@/lib/public-data";
import { Navbar } from "@/components/Navbar";
import { ExpressOrderBoard } from "@/components/ExpressOrderBoard";
import { OrderBagDrawer } from "@/components/OrderBagDrawer";

export const dynamic = "force-dynamic";

export default async function OrderPage() {
  const [content, categories] = await Promise.all([
    getSiteContent(),
    getPublicMenuCategories(),
  ]);

  return (
    <div className="min-h-screen bg-limestone text-espresso">
      <Navbar
        brandName={content.brandName}
        announcementText={content.announcementText}
        theme="dark"
      />

      {/* Compact Espresso Kitchen Dispatch Header (Distinct from /menu) */}
      <section className="bg-[#160E0B] text-cream pt-28 pb-10 px-6 sm:px-10 border-b border-champagne/20">
        <div className="max-w-[1380px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.32em] text-champagne">
              Direct Kitchen Dispatch · Pickup &amp; Local Delivery
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-light text-cream leading-none">
              Express Order Counter
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.22em]">
            <span className="px-3.5 py-2 border border-cream/18 bg-white/[0.04] text-cream/85">
              Prep: 20–25 Mins
            </span>
            <span className="px-3.5 py-2 border border-cream/18 bg-white/[0.04] text-champagne">
              UPI / Cash · WhatsApp Confirmed
            </span>
          </div>
        </div>
      </section>

      <ExpressOrderBoard categories={categories} />

      <footer className="bg-burgundy-deep text-cream/70 border-t border-champagne/15 py-10 px-6 text-center text-[11px] uppercase tracking-[0.24em]">
        <Link href="/" className="hover:text-champagne transition">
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
