import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { getSiteContent } from "@/lib/cms";

export async function GET() {
  try {
    const content = await getSiteContent();
    return NextResponse.json(content);
  } catch (err) {
    console.error("GET /api/cms error:", err);
    return NextResponse.json({ error: "Failed to load site content" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const allowedKeys = [
      "brandName",
      "tagline",
      "announcementText",
      "heroEyebrow",
      "heroHeadline",
      "heroSubheadline",
      "heroPrimaryCta",
      "heroSecondaryCta",
      "heroImage",
      "storyEyebrow",
      "storyHeadline",
      "storyBody",
      "storyQuote",
      "city",
      "address",
      "hours",
      "phone",
      "whatsappNumber",
      "email",
      "instagramHandle",
      "instagramUrl",
      "spacesJson",
    ];

    const updates: Array<{ key: string; value: string }> = [];
    for (const key of allowedKeys) {
      if (key in body && body[key] !== undefined && body[key] !== null) {
        const val = typeof body[key] === "string" ? body[key] : JSON.stringify(body[key]);
        updates.push({ key, value: val });
      }
    }

    if (Array.isArray(body.spaces)) {
      updates.push({ key: "spacesJson", value: JSON.stringify(body.spaces) });
    }

    await prisma.$transaction(
      updates.map((u) =>
        prisma.siteSetting.upsert({
          where: { key: u.key },
          update: { value: u.value },
          create: { key: u.key, value: u.value },
        })
      )
    );

    const updated = await getSiteContent();
    return NextResponse.json(updated);
  } catch (err) {
    console.error("PUT /api/cms error:", err);
    return NextResponse.json({ error: "Failed to save site content" }, { status: 500 });
  }
}

