import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma, hasDatabaseUrl } from "@/lib/prisma";
import { getSiteContent } from "@/lib/cms";
import { getPublicEvents, getPublicMenuCategories } from "@/lib/public-data";
import { getTodayIstDate } from "@/lib/format";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const siteContent = await getSiteContent();
  const todayDate = getTodayIstDate();

  try {
    if (!hasDatabaseUrl) {
      throw new Error("DATABASE_URL not configured in environment");
    }

    const [
      reservations,
      waitlistEntries,
      foodOrders,
      events,
      ticketOrders,
      menuCategories,
    ] = await Promise.all([
      prisma.reservation.findMany({ orderBy: [{ date: "desc" }, { createdAt: "desc" }] }),
      prisma.waitlistEntry.findMany({
        orderBy: [{ queueDate: "desc" }, { queueNumber: "asc" }],
        take: 500,
      }),
      prisma.foodOrder.findMany({
        orderBy: { createdAt: "desc" },
        include: { items: true },
      }),
      prisma.event.findMany({
        orderBy: [{ date: "asc" }, { createdAt: "desc" }],
        include: { tiers: { orderBy: { sortOrder: "asc" } } },
      }),
      prisma.ticketOrder.findMany({
        orderBy: { createdAt: "desc" },
        include: {
          event: { select: { title: true, date: true, startTime: true, zone: true } },
          tier: { select: { name: true } },
        },
      }),
      prisma.menuCategory.findMany({
        orderBy: { sortOrder: "asc" },
        include: { items: { orderBy: { sortOrder: "asc" } } },
      }),
    ]);

    return (
      <AdminDashboard
        adminName={session.name}
        todayDate={todayDate}
        initialSiteContent={siteContent}
        initialReservations={reservations.map((r) => ({
          ...r,
          createdAt: r.createdAt.toISOString(),
        }))}
        initialWaitlist={waitlistEntries.map((w) => ({
          ...w,
          notifiedAt: w.notifiedAt ? w.notifiedAt.toISOString() : null,
          seatedAt: w.seatedAt ? w.seatedAt.toISOString() : null,
          createdAt: w.createdAt.toISOString(),
        }))}
        initialFoodOrders={foodOrders.map((o) => ({
          ...o,
          createdAt: o.createdAt.toISOString(),
        }))}
        initialEvents={events}
        initialTicketOrders={ticketOrders.map((o) => ({
          ...o,
          createdAt: o.createdAt.toISOString(),
          checkedInAt: o.checkedInAt ? o.checkedInAt.toISOString() : null,
        }))}
        initialMenuCategories={menuCategories}
      />
    );
  } catch {
    const [fallbackMenu, fallbackEvents] = await Promise.all([
      getPublicMenuCategories(),
      getPublicEvents(),
    ]);

    return (
      <div>
        <div className="bg-terracotta text-cream text-xs px-6 py-3 text-center">
          Note: <strong>DATABASE_URL</strong> is not yet active on this deployment. Add{" "}
          <code>DATABASE_URL</code> in Vercel → Settings → Environment Variables and Redeploy to save changes permanently.
        </div>
        <AdminDashboard
          adminName={session.name}
          todayDate={todayDate}
          initialSiteContent={siteContent}
          initialReservations={[]}
          initialWaitlist={[]}
          initialFoodOrders={[]}
          initialEvents={fallbackEvents.map((ev) => ({
            ...ev,
            isPublished: true,
            isFeatured: true,
          }))}
          initialTicketOrders={[]}
          initialMenuCategories={fallbackMenu.map((cat) => ({
            ...cat,
            items: cat.items.map((item) => ({ ...item, categoryId: cat.id })),
          }))}
        />
      </div>
    );
  }
}
