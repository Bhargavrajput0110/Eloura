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
  try {
    const body = await request.json();
    const guestName = String(body.guestName || "").trim();
    const guestPhone = String(body.guestPhone || "").trim();
    const guestEmail = body.guestEmail ? String(body.guestEmail).trim() : null;
    const date = String(body.date || "").trim();
    const timeSlot = String(body.timeSlot || "").trim();
    const guests = Math.max(1, Math.min(30, Math.round(Number(body.guests) || 2)));
    const seatingPreference = String(body.seatingPreference || "Main Dining Room").trim();
    const occasion = body.occasion ? String(body.occasion).trim() : null;
    const message = body.message ? String(body.message).trim() : null;

    let status = "PENDING";
    if (body.status) {
      const session = await getAdminSession();
      if (session) {
        status = String(body.status).trim();
      }
    }

    if (!guestName || !guestPhone || !date || !timeSlot) {
      return NextResponse.json(
        { error: "Name, phone number, date, and time are required." },
        { status: 400 }
      );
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

