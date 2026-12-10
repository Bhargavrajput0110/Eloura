import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getSiteContent } from "@/lib/cms";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [siteContent, reservations, foodOrders, events, ticketOrders, menuCategories] =
    await Promise.all([
      getSiteContent(),
      prisma.reservation.findMany({ orderBy: { createdAt: "desc" } }),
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
      initialSiteContent={siteContent}
      initialReservations={reservations.map((r) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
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
}
