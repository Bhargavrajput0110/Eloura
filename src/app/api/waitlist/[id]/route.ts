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

    const nextStatus = body.status !== undefined ? String(body.status) : undefined;
    const now = new Date();

    const entry = await prisma.waitlistEntry.update({
      where: { id },
      data: {
        ...(nextStatus !== undefined ? { status: nextStatus } : {}),
        ...(nextStatus === "NOTIFIED" ? { notifiedAt: now } : {}),
        ...(nextStatus === "SEATED" ? { seatedAt: now } : {}),
        ...(body.estimatedWaitMins !== undefined
          ? { estimatedWaitMins: Math.max(0, Number(body.estimatedWaitMins) || 0) }
          : {}),
        ...(body.notes !== undefined ? { notes: String(body.notes) } : {}),
        ...(body.seatingPreference !== undefined
          ? { seatingPreference: String(body.seatingPreference) }
          : {}),
      },
    });

    return NextResponse.json({
      entry: {
        ...entry,
        notifiedAt: entry.notifiedAt?.toISOString() ?? null,
        seatedAt: entry.seatedAt?.toISOString() ?? null,
        createdAt: entry.createdAt.toISOString(),
        updatedAt: entry.updatedAt.toISOString(),
      },
    });
  } catch (err) {
    console.error("PATCH /api/waitlist/[id] error:", err);
    return NextResponse.json({ error: "Failed to update waitlist entry" }, { status: 500 });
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
    await prisma.waitlistEntry.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/waitlist/[id] error:", err);
    return NextResponse.json({ error: "Failed to delete waitlist entry" }, { status: 500 });
  }
}

