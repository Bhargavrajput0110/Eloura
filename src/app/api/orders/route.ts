import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { generateCode } from "@/lib/format";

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
  try {
    const body = await request.json();
    const customerName = String(body.customerName || "").trim();
    const customerPhone = String(body.customerPhone || "").trim();
    const fulfillmentType = body.fulfillmentType === "DELIVERY" ? "DELIVERY" : "PICKUP";
    const deliveryAddress = body.deliveryAddress ? String(body.deliveryAddress).trim() : null;
    const scheduledTime = String(body.scheduledTime || "ASAP").trim();
    const notes = body.notes ? String(body.notes).trim() : null;
    const rawItems = Array.isArray(body.items) ? body.items : [];

    if (!customerName || !customerPhone) {
      return NextResponse.json(
        { error: "Please enter your name and phone number." },
        { status: 400 }
      );
    }

    if (fulfillmentType === "DELIVERY" && !deliveryAddress) {
      return NextResponse.json(
        { error: "Please provide a delivery address." },
        { status: 400 }
      );
    }

    if (rawItems.length === 0) {
      return NextResponse.json(
        { error: "Your order bag is empty." },
        { status: 400 }
      );
    }

    // Validate items against database prices to ensure integrity
    const itemIds = rawItems
      .map((i: { menuItemId?: string }) => String(i.menuItemId || ""))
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

