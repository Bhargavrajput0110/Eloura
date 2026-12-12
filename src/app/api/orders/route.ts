import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { generateCode } from "@/lib/format";
import { checkRateLimit } from "@/lib/rate-limit";
import { foodOrderCreateSchema } from "@/lib/validation";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const orders = await prisma.foodOrder.findMany({
      orderBy: { createdAt: "desc" },
      include: { items: true },
    });
    return NextResponse.json({ orders });
  } catch (err) {
    console.error("GET /api/orders error:", err);
    return NextResponse.json({ error: "Failed to load orders" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const limited = checkRateLimit(request, "orders", 10, 60_000);
  if (limited) return limited;

  try {
    const body = await request.json();
    const parsed = foodOrderCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid order details." },
        { status: 400 }
      );
    }

    const {
      customerName,
      customerPhone,
      fulfillmentType,
      scheduledTime,
      items: rawItems,
    } = parsed.data;
    const deliveryAddress = parsed.data.deliveryAddress || null;
    const notes = parsed.data.notes || null;

    if (fulfillmentType === "DELIVERY" && !deliveryAddress) {
      return NextResponse.json(
        { error: "Please provide a delivery address." },
        { status: 400 }
      );
    }

    // Validate items against database prices to ensure integrity
    const itemIds = rawItems
      .map((i) => String(i.menuItemId || ""))
      .filter(Boolean);
    const dbItems = await prisma.menuItem.findMany({
      where: { id: { in: itemIds }, isAvailable: true },
    });
    const dbMap = new Map(dbItems.map((d) => [d.id, d]));

    const lineItems: {
      menuItemId: string;
      name: string;
      unitPrice: number;
      quantity: number;
      lineTotal: number;
    }[] = [];

    for (const reqItem of rawItems as Array<{ menuItemId?: string; quantity?: number }>) {
      const dbItem = dbMap.get(String(reqItem.menuItemId || ""));
      if (!dbItem) continue;
      const qty = Math.max(1, Math.min(20, Math.round(Number(reqItem.quantity) || 1)));
      lineItems.push({
        menuItemId: dbItem.id,
        name: dbItem.name,
        unitPrice: dbItem.price,
        quantity: qty,
        lineTotal: dbItem.price * qty,
      });
    }

    if (lineItems.length === 0) {
      return NextResponse.json(
        { error: "None of the selected dishes are currently available." },
        { status: 400 }
      );
    }

    const subtotal = lineItems.reduce((sum, l) => sum + l.lineTotal, 0);
    const orderCode = generateCode("ORD");

    const order = await prisma.foodOrder.create({
      data: {
        orderCode,
        customerName,
        customerPhone,
        fulfillmentType,
        deliveryAddress,
        scheduledTime,
        notes,
        subtotal,
        totalAmount: subtotal,
        status: "NEW",
        items: {
          create: lineItems,
        },
      },
      include: { items: true },
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch (err) {
    console.error("POST /api/orders error:", err);
    return NextResponse.json({ error: "Could not place order." }, { status: 500 });
  }
}

