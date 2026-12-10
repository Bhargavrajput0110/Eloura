import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const includeUnpublished = searchParams.get("all") === "1";

    const events = await prisma.event.findMany({
      where: includeUnpublished ? {} : { isPublished: true },
      orderBy: [{ date: "asc" }, { createdAt: "desc" }],
      include: {
        tiers: { orderBy: { sortOrder: "asc" } },
        _count: { select: { orders: true } },
      },
    });

    return NextResponse.json({ events });
  } catch (err) {
    console.error("GET /api/events error:", err);
    return NextResponse.json({ error: "Failed to load events" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const title = String(body.title || "").trim();
    if (!title || !body.date || !body.startTime) {
      return NextResponse.json(
        { error: "Title, date, and start time are required." },
        { status: 400 }
      );
    }

    const baseSlug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const slug = `${baseSlug}-${Math.floor(100 + Math.random() * 900)}`;

    const rawHighlights = Array.isArray(body.highlights)
      ? body.highlights.map((h: unknown) => String(h).trim()).filter(Boolean)
      : String(body.highlights || "")
          .split("\n")
          .map((h) => h.trim())
          .filter(Boolean);

    const tiersInput = Array.isArray(body.tiers) && body.tiers.length > 0
      ? body.tiers
      : [
          {
            name: "General Guest Pass",
            description: "Entry + 1 signature welcome drink",
            price: 1500,
            capacity: 50,
          },
        ];

    const event = await prisma.event.create({
      data: {
        title,
        slug,
        subtitle: String(body.subtitle || "").trim(),
        category: String(body.category || "SUNDOWNER"),
        date: String(body.date),
        startTime: String(body.startTime),
        endTime: String(body.endTime || "11:30 PM"),
        zone: String(body.zone || "The Curved Fringe Bar"),
        coverImage: String(body.coverImage || "/images/eloura/bar-chandelier.jpg"),
        description: String(body.description || "").trim(),
        highlights: JSON.stringify(rawHighlights),
        dressCode: String(body.dressCode || "Elevated Resort / Terracotta Chic"),
        isPublished: body.isPublished !== false,
        isFeatured: Boolean(body.isFeatured),
        tiers: {
          create: tiersInput.map(
            (
              t: { name: string; description?: string; price: number; capacity: number },
              idx: number
            ) => ({
              name: String(t.name || `Tier ${idx + 1}`),
              description: String(t.description || ""),
              price: Math.max(0, Math.round(Number(t.price) || 0)),
              capacity: Math.max(1, Math.round(Number(t.capacity) || 30)),
              sortOrder: idx + 1,
            })
          ),
        },
      },
      include: { tiers: true },
    });

    return NextResponse.json({ event }, { status: 201 });
  } catch (err) {
    console.error("POST /api/events error:", err);
    return NextResponse.json({ error: "Failed to create event" }, { status: 500 });
  }
}

