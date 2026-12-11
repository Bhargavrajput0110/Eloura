import { Suspense } from "react";
import Link from "next/link";
import { getSiteContent } from "@/lib/cms";
import { Navbar } from "@/components/Navbar";
import { WaitlistClient } from "@/components/WaitlistClient";
import { OrderBagDrawer } from "@/components/OrderBagDrawer";

export const dynamic = "force-dynamic";

export default async function WaitlistPage() {
  const content = await getSiteContent();

  return (
    <div className="min-h-screen bg-limestone text-espresso">
      <Navbar
        brandName={content.brandName}
        announcementText={content.announcementText}
        theme="light"
      />

      <section className="pt-32 pb-10 sm:pt-36 sm:pb-12 px-6 sm:px-8 max-w-[1180px] mx-auto">
        <div className="border-b border-espresso/15 pb-7 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <p className="text-[10px] uppercase tracking-[0.34em] text-terracotta">
              {content.brandName} · Door Self-Service Check-In
            </p>
            <h1 className="font-display text-5xl sm:text-6xl font-light text-espresso leading-[0.96]">
              Live Door <span className="italic text-terracotta">Waiting List</span>.
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-taupe max-w-md font-light leading-relaxed">
            Receive an instant queue number and we&apos;ll call your mobile as soon as
            your table is ready. Planning for a future date?{" "}
            <Link
              href="/#reserve"
              className="text-espresso underline underline-offset-4 hover:text-terracotta"
            >
              Book a future table →
            </Link>
          </p>
        </div>
      </section>

      <Suspense fallback={null}>
        <WaitlistClient
          brandName={content.brandName}
          city={content.city}
          hours={content.hours}
          phone={content.phone}
          whatsappNumber={content.whatsappNumber}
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

