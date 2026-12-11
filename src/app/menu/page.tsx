import { Suspense } from "react";
import Link from "next/link";
import { getSiteContent } from "@/lib/cms";
import { getPublicMenuCategories } from "@/lib/public-data";
import { Navbar } from "@/components/Navbar";
import { PrintedMenu } from "@/components/PrintedMenu";
import { OrderBagDrawer } from "@/components/OrderBagDrawer";

export const dynamic = "force-dynamic";

export default async function MenuPage() {
  const [content, categories] = await Promise.all([
    getSiteContent(),
    getPublicMenuCategories(),
  ]);

  return (
    <div className="min-h-screen bg-limestone text-espresso">
      <Navbar
        brandName={content.brandName}
        announcementText={content.announcementText}
        theme="light"
      />

      {/* Warm Ivory Linen Folio Masthead (Distinct from /order and /events) */}
      <section className="pt-32 pb-12 sm:pt-36 sm:pb-14 px-6 sm:px-10 max-w-[1260px] mx-auto">
        <div className="border-b border-espresso/15 pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="text-[10px] uppercase tracking-[0.34em] text-terracotta">
              {content.brandName} Bound Culinary Folio · 100% Pure Vegetarian
            </p>
            <h1 className="font-display text-5xl sm:text-7xl font-light text-espresso leading-[0.96]">
              The Bound <span className="italic text-terracotta">Menu</span>.
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-taupe max-w-md font-light leading-relaxed">
            Three complete kitchen books — read at your leisure or tap{" "}
            <strong className="text-espresso font-medium">+</strong> beside any dish to
            build a takeaway bag.
          </p>
        </div>
      </section>

      <Suspense fallback={null}>
        <PrintedMenu
          categories={categories}
          brandName={content.brandName}
          city={content.city}
          hours={content.hours}
        />
      </Suspense>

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
