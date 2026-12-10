import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  try {
    const categories = await prisma.menuCategory.findMany({
      orderBy: { sortOrder: "asc" },
      include: {
        items: {
          orderBy: { sortOrder: "asc" },
        },
      },
    });
    return NextResponse.json({ categories });
  } catch (err) {
    console.error("GET /api/menu error:", err);
    return NextResponse.json({ error: "Failed to load menu" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();

    if (body.type === "category") {
      const name = String(body.name || "").trim();
      if (!name) {
        return NextResponse.json({ error: "Category name is required" }, { status: 400 });
      }
      const slug =
        String(body.slug || name)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "") +
        "-" +
        Math.floor(100 + Math.random() * 900);

      const category = await prisma.menuCategory.create({
        data: {
          book: String(body.book || "ALL_DAY"),
          name,
          slug,
          description: body.description ? String(body.description) : null,
          sortOrder: Number(body.sortOrder) || 30,
        },
      });
      return NextResponse.json({ category }, { status: 201 });
    }

    const { categoryId, name, description, price, dietary, isSignature, isSpicy, isJain, isAvailable } = body;
    if (!categoryId || !name) {
      return NextResponse.json(
        { error: "Category and dish name are required." },
        { status: 400 }
      );
    }

    const item = await prisma.menuItem.create({
      data: {
        categoryId: String(categoryId),
        name: String(name).trim(),
        description: String(description || "").trim(),
        price: Math.max(0, Math.round(Number(price) || 0)),
        dietary: String(dietary || "VEG"),
        isSignature: Boolean(isSignature),
        isSpicy: Boolean(isSpicy),
        isJain: Boolean(isJain),
        isAvailable: isAvailable !== false,
      },
    });
    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    console.error("POST /api/menu error:", err);
    return NextResponse.json({ error: "Failed to create menu entry" }, { status: 500 });
  }
}
