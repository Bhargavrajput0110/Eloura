import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { generateCode } from "@/lib/format";
import { checkRateLimit } from "@/lib/rate-limit";
import { reservationCreateSchema } from "@/lib/validation";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const reservations = await prisma.reservation.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ reservations });
  } catch (err) {
    console.error("GET /api/reservations error:", err);
    return NextResponse.json({ error: "Failed to load reservations" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const limited = checkRateLimit(request, "reservations", 10, 60_000);
  if (limited) return limited;

  try {
    const body = await request.json();
    const parsed = reservationCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid reservation details." },
        { status: 400 }
      );
    }

    const { guestName, guestPhone, date, timeSlot, guests, seatingPreference } =
      parsed.data;
    const guestEmail = parsed.data.guestEmail || null;
    const occasion = parsed.data.occasion || null;
    const message = parsed.data.message || null;

    let status = "PENDING";
    if (parsed.data.status) {
      const session = await getAdminSession();
      if (session) {
        status = parsed.data.status;
      }
    }

    const reservation = await prisma.reservation.create({
      data: {
        referenceCode: generateCode("RES"),
        guestName,
        guestPhone,
        guestEmail,
        date,
        timeSlot,
        guests,
        seatingPreference,
        occasion,
        message,
        status,
      },
    });

    return NextResponse.json({ reservation }, { status: 201 });
  } catch (err) {
    console.error("POST /api/reservations error:", err);
    return NextResponse.json({ error: "Could not submit reservation request." }, { status: 500 });
  }
}

