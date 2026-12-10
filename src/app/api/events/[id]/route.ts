import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const event = await prisma.event.findFirst({
      where: { OR: [{ id }, { slug: id }] },
      include: { tiers: { orderBy: { sortOrder: "asc" } } },
    });
    if (!event) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 });
    }
    return NextResponse.json({ event });
  } catch (err) {
    console.error("GET /api/events/[id] error:", err);
    return NextResponse.json({ error: "Failed to load event" }, { status: 500 });
  }
}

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

    const event = await prisma.event.update({
      where: { id },
      data: {
        ...(body.title !== undefined ? { title: String(body.title).trim() } : {}),
        ...(body.subtitle !== undefined ? { subtitle: String(body.subtitle).trim() } : {}),
        ...(body.category !== undefined ? { category: String(body.category) } : {}),
        ...(body.date !== undefined ? { date: String(body.date) } : {}),
        ...(body.startTime !== undefined ? { startTime: String(body.startTime) } : {}),
        ...(body.endTime !== undefined ? { endTime: String(body.endTime) } : {}),
        ...(body.zone !== undefined ? { zone: String(body.zone) } : {}),
        ...(body.coverImage !== undefined ? { coverImage: String(body.coverImage) } : {}),
        ...(body.description !== undefined ? { description: String(body.description) } : {}),
        ...(body.dressCode !== undefined ? { dressCode: String(body.dressCode) } : {}),
        ...(body.isPublished !== undefined ? { isPublished: Boolean(body.isPublished) } : {}),
        ...(body.isFeatured !== undefined ? { isFeatured: Boolean(body.isFeatured) } : {}),
        ...(body.highlights !== undefined
          ? {
              highlights: JSON.stringify(
                Array.isArray(body.highlights)
                  ? body.highlights
                  : String(body.highlights)
                      .split("\n")
                      .map((h) => h.trim())
                      .filter(Boolean)
              ),
            }
          : {}),
      },
      include: { tiers: { orderBy: { sortOrder: "asc" } } },
    });

    return NextResponse.json({ event });
  } catch (err) {
    console.error("PATCH /api/events/[id] error:", err);
    return NextResponse.json({ error: "Failed to update event" }, { status: 500 });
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
    await prisma.event.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/events/[id] error:", err);
    return NextResponse.json({ error: "Failed to delete event" }, { status: 500 });
  }
}

