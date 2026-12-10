import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSiteContent } from "@/lib/cms";
import { Navbar } from "@/components/Navbar";
import { PrintedMenu } from "@/components/PrintedMenu";
import { OrderBagDrawer } from "@/components/OrderBagDrawer";
import { BotanicalBackdrop, FiligreeDivider } from "@/components/BotanicalBackdrop";
import { BlurText } from "@/components/reactbits/BlurText";
import { ShinyText } from "@/components/reactbits/ShinyText";

export const dynamic = "force-dynamic";

export default async function OrderPage() {
  const [content, categories] = await Promise.all([
    getSiteContent(),
    prisma.menuCategory.findMany({
      orderBy: { sortOrder: "asc" },
      include: { items: { orderBy: { sortOrder: "asc" } } },
    }),
  ]);

  return (
    <div className="min-h-screen bg-limestone text-espresso">
      <Navbar
        brandName={content.brandName}
        announcementText={content.announcementText}
        theme="dark"
      />

      {/* Embossed Burgundy Order Header */}
      <section className="relative bg-burgundy text-cream pt-32 pb-16 sm:pt-36 sm:pb-20 px-6 overflow-hidden border-b border-champagne/20">
        <BotanicalBackdrop />
        <div className="relative z-10 max-w-[920px] mx-auto text-center space-y-4">
          <ShinyText
            text="DIRECT KITCHEN PICKUP & LOCAL DELIVERY"
            variant="light"
            className="text-[10px] uppercase tracking-[0.34em]"
          />
          <BlurText
            as="h1"
            text="Order Online"
            className="font-display text-5xl sm:text-7xl font-light text-cream leading-none"
          />
          <FiligreeDivider className="w-28 h-5 text-champagne mx-auto" />
          <p className="text-xs sm:text-sm text-cream/75 max-w-md mx-auto font-light leading-relaxed">
            Build your bag below — zero prepayment required. Pay via UPI or Cash and confirm directly on WhatsApp.
          </p>
        </div>
      </section>

      <div className="pt-10">
        <PrintedMenu
          categories={categories}
          brandName={content.brandName}
          city={content.city}
          hours={content.hours}
          mode="order"
        />
      </div>

      <footer className="bg-burgundy-deep text-cream/70 border-t border-champagne/15 py-10 px-6 text-center text-[11px] uppercase tracking-[0.24em]">
        <Link href="/" className="hover:text-champagne transition">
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
