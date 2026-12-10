import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await request.json();
    const status = String(body.status || "");

    if (!["CONFIRMED", "CHECKED_IN", "CANCELLED"].includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const existing = await prisma.ticketOrder.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Ticket order not found" }, { status: 404 });
    }

    const order = await prisma.$transaction(async (tx) => {
      // Restore capacity if cancelling an active ticket
      if (status === "CANCELLED" && existing.status !== "CANCELLED") {
        await tx.ticketTier.update({
          where: { id: existing.tierId },
          data: { soldCount: { decrement: existing.quantity } },
        });
      }
      // Re-increment capacity if un-cancelling
      if (status !== "CANCELLED" && existing.status === "CANCELLED") {
        await tx.ticketTier.update({
          where: { id: existing.tierId },
          data: { soldCount: { increment: existing.quantity } },
        });
      }

      return tx.ticketOrder.update({
        where: { id },
        data: {
          status,
          checkedInAt: status === "CHECKED_IN" ? new Date() : null,
        },
        include: {
          event: { select: { title: true, date: true, startTime: true, zone: true } },
          tier: { select: { name: true } },
        },
      });
    });

    return NextResponse.json({ order });
  } catch (err) {
    console.error("PATCH /api/tickets/[id] error:", err);
    return NextResponse.json({ error: "Failed to update ticket order" }, { status: 500 });
  }
}

