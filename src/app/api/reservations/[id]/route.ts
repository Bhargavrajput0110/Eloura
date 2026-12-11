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

    const reservation = await prisma.reservation.update({
      where: { id },
      data: {
        ...(body.status !== undefined ? { status: String(body.status) } : {}),
        ...(body.adminNotes !== undefined ? { adminNotes: String(body.adminNotes) } : {}),
        ...(body.date !== undefined ? { date: String(body.date) } : {}),
        ...(body.timeSlot !== undefined ? { timeSlot: String(body.timeSlot) } : {}),
        ...(body.guests !== undefined ? { guests: Math.max(1, Number(body.guests) || 2) } : {}),
        ...(body.seatingPreference !== undefined
          ? { seatingPreference: String(body.seatingPreference) }
          : {}),
      },
    });

    return NextResponse.json({ reservation });
  } catch (err) {
    console.error("PATCH /api/reservations/[id] error:", err);
    return NextResponse.json({ error: "Failed to update reservation" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    await prisma.reservation.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/reservations/[id] error:", err);
    return NextResponse.json({ error: "Failed to delete reservation" }, { status: 500 });
  }
}

