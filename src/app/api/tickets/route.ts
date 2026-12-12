import { NextResponse } from "next/server";
import QRCode from "qrcode";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { generateCode } from "@/lib/format";
import { processTicketPayment, type PaymentMode } from "@/lib/payment";
import { checkRateLimit } from "@/lib/rate-limit";
import { ticketOrderCreateSchema } from "@/lib/validation";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const orders = await prisma.ticketOrder.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        event: { select: { title: true, date: true, startTime: true, zone: true } },
        tier: { select: { name: true } },
      },
    });
    return NextResponse.json({ orders });
  } catch (err) {
    console.error("GET /api/tickets error:", err);
    return NextResponse.json({ error: "Failed to load ticket orders" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const limited = checkRateLimit(request, "tickets", 10, 60_000);
  if (limited) return limited;

  try {
    const body = await request.json();
    const parsed = ticketOrderCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid ticket booking details." },
        { status: 400 }
      );
    }

    const { eventId, tierId, guestName, guestEmail, guestPhone, quantity } =
      parsed.data;
    const paymentMode: PaymentMode =
      parsed.data.paymentMode === "PAY_AT_VENUE" ? "PAY_AT_VENUE" : "DEMO_INSTANT";
    const notes = parsed.data.notes || null;

    const tier = await prisma.ticketTier.findFirst({
      where: { id: tierId, eventId },
      include: { event: true },
    });

    if (!tier || !tier.event.isPublished) {
      return NextResponse.json({ error: "Selected event or ticket tier is unavailable." }, { status: 404 });
    }

    const remaining = tier.capacity - tier.soldCount;
    if (quantity > remaining) {
      return NextResponse.json(
        { error: remaining <= 0 ? "This tier is sold out." : `Only ${remaining} pass(es) left in this tier.` },
        { status: 409 }
      );
    }

    const orderCode = generateCode("ELR");
    const totalAmount = tier.price * quantity;

    const paymentResult = await processTicketPayment({
      orderCode,
      amountInr: totalAmount,
      guestName,
      guestEmail,
      guestPhone,
      mode: paymentMode,
    });

    if (!paymentResult.approved) {
      return NextResponse.json({ error: paymentResult.message }, { status: 402 });
    }

    const order = await prisma.$transaction(async (tx) => {
      await tx.ticketTier.update({
        where: { id: tier.id },
        data: { soldCount: { increment: quantity } },
      });

      return tx.ticketOrder.create({
        data: {
          orderCode,
          eventId: tier.eventId,
          tierId: tier.id,
          guestName,
          guestEmail,
          guestPhone,
          quantity,
          unitPrice: tier.price,
          totalAmount,
          paymentMode: paymentResult.provider,
          paymentRef: paymentResult.paymentRef,
          status: "CONFIRMED",
          notes,
        },
        include: {
          event: true,
          tier: true,
        },
      });
    });

    const qrPayload = JSON.stringify({
      code: order.orderCode,
      event: order.event.title,
      date: order.event.date,
      tier: order.tier.name,
      qty: order.quantity,
      guest: order.guestName,
    });

    const qrDataUrl = await QRCode.toDataURL(qrPayload, {
      width: 280,
      margin: 2,
      color: {
        dark: "#241712",
        light: "#F7F1E8",
      },
    });

    return NextResponse.json(
      {
        order,
        qrDataUrl,
        paymentMessage: paymentResult.message,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/tickets error:", err);
    return NextResponse.json({ error: "Could not complete ticket booking." }, { status: 500 });
  }
}

