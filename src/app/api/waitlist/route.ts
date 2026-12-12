import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { generateCode, getTodayIstDate } from "@/lib/format";
import { checkRateLimit } from "@/lib/rate-limit";
import { waitlistCreateSchema } from "@/lib/validation";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code")?.trim();
  const summary = searchParams.get("summary") === "true";
  const today = getTodayIstDate();

  // 1. Public lookup by guest's personal queueCode (no other guests' PII returned)
  if (code) {
    try {
      const entry = await prisma.waitlistEntry.findUnique({
        where: { queueCode: code },
      });
      if (!entry) {
        return NextResponse.json({ error: "Queue pass not found" }, { status: 404 });
      }

      const [partiesAhead, activeWaitingCount] = await Promise.all([
        prisma.waitlistEntry.count({
          where: {
            queueDate: entry.queueDate,
            status: "WAITING",
            queueNumber: { lt: entry.queueNumber },
          },
        }),
        prisma.waitlistEntry.count({
          where: {
            queueDate: entry.queueDate,
            status: "WAITING",
          },
        }),
      ]);

      return NextResponse.json({
        entry: {
          id: entry.id,
          queueCode: entry.queueCode,
          queueNumber: entry.queueNumber,
          queueDate: entry.queueDate,
          guestName: entry.guestName,
          guests: entry.guests,
          seatingPreference: entry.seatingPreference,
          notes: entry.notes,
          status: entry.status,
          estimatedWaitMins: entry.estimatedWaitMins,
          notifiedAt: entry.notifiedAt?.toISOString() ?? null,
          seatedAt: entry.seatedAt?.toISOString() ?? null,
          createdAt: entry.createdAt.toISOString(),
        },
        partiesAhead,
        activeWaitingCount,
      });
    } catch (err) {
      console.error("GET /api/waitlist?code error:", err);
      return NextResponse.json({ error: "Unable to load queue status" }, { status: 500 });
    }
  }

  // 2. Public aggregate queue summary (no PII)
  if (summary) {
    try {
      const [waitingCount, latestNotified, lastEntry] = await Promise.all([
        prisma.waitlistEntry.count({
          where: { queueDate: today, status: "WAITING" },
        }),
        prisma.waitlistEntry.findFirst({
          where: { queueDate: today, status: { in: ["NOTIFIED", "SEATED"] } },
          orderBy: { notifiedAt: "desc" },
          select: { queueNumber: true },
        }),
        prisma.waitlistEntry.findFirst({
          where: { queueDate: today },
          orderBy: { queueNumber: "desc" },
          select: { queueNumber: true },
        }),
      ]);

      return NextResponse.json({
        todayDate: today,
        waitingCount,
        lastCalledNumber: latestNotified?.queueNumber ?? 0,
        nextQueueNumber: (lastEntry?.queueNumber ?? 0) + 1,
        estimatedWaitMins: waitingCount === 0 ? 10 : Math.min(90, waitingCount * 10),
      });
    } catch {
      return NextResponse.json({
        todayDate: today,
        waitingCount: 0,
        lastCalledNumber: 0,
        nextQueueNumber: 1,
        estimatedWaitMins: 10,
      });
    }
  }

  // 3. Full Admin queue & prior waitlist archive
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const entries = await prisma.waitlistEntry.findMany({
      orderBy: [{ queueDate: "desc" }, { queueNumber: "asc" }],
      take: 500,
    });
    return NextResponse.json({
      todayDate: today,
      entries: entries.map((e) => ({
        ...e,
        notifiedAt: e.notifiedAt?.toISOString() ?? null,
        seatedAt: e.seatedAt?.toISOString() ?? null,
        createdAt: e.createdAt.toISOString(),
        updatedAt: e.updatedAt.toISOString(),
      })),
    });
  } catch (err) {
    console.error("GET /api/waitlist admin error:", err);
    return NextResponse.json({ error: "Failed to load waitlist" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const limited = checkRateLimit(request, "waitlist", 10, 60_000);
  if (limited) return limited;

  try {
    const body = await request.json();
    const parsed = waitlistCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid waitlist input." },
        { status: 400 }
      );
    }

    const { guestName, guestPhone, guests, seatingPreference } = parsed.data;
    const notes = parsed.data.notes || null;

    const today = getTodayIstDate();

    // Prevent duplicate active queue passes for the same phone number today
    const existingActive = await prisma.waitlistEntry.findFirst({
      where: {
        queueDate: today,
        guestPhone,
        status: { in: ["WAITING", "NOTIFIED"] },
      },
    });

    if (existingActive) {
      const partiesAhead = await prisma.waitlistEntry.count({
        where: {
          queueDate: today,
          status: "WAITING",
          queueNumber: { lt: existingActive.queueNumber },
        },
      });
      return NextResponse.json(
        {
          entry: {
            ...existingActive,
            notifiedAt: existingActive.notifiedAt?.toISOString() ?? null,
            seatedAt: existingActive.seatedAt?.toISOString() ?? null,
            createdAt: existingActive.createdAt.toISOString(),
          },
          partiesAhead,
          duplicate: true,
        },
        { status: 200 }
      );
    }

    const result = await prisma.$transaction(async (tx) => {
      const [agg, waitingAhead] = await Promise.all([
        tx.waitlistEntry.aggregate({
          where: { queueDate: today },
          _max: { queueNumber: true },
        }),
        tx.waitlistEntry.count({
          where: { queueDate: today, status: "WAITING" },
        }),
      ]);

      const nextNum = (agg._max.queueNumber ?? 0) + 1;
      const estimatedWaitMins = waitingAhead === 0 ? 10 : Math.min(90, waitingAhead * 10);

      let queueCode = generateCode("WL");
      // Ensure unique code in rare random collision
      const existing = await tx.waitlistEntry.findUnique({ where: { queueCode } });
      if (existing) {
        queueCode = `${generateCode("WL")}${nextNum}`;
      }

      const entry = await tx.waitlistEntry.create({
        data: {
          queueCode,
          queueNumber: nextNum,
          queueDate: today,
          guestName,
          guestPhone,
          guests,
          seatingPreference,
          notes,
          status: "WAITING",
          estimatedWaitMins,
        },
      });

      return { entry, partiesAhead: waitingAhead };
    });

    return NextResponse.json(
      {
        entry: {
          id: result.entry.id,
          queueCode: result.entry.queueCode,
          queueNumber: result.entry.queueNumber,
          queueDate: result.entry.queueDate,
          guestName: result.entry.guestName,
          guestPhone: result.entry.guestPhone,
          guests: result.entry.guests,
          seatingPreference: result.entry.seatingPreference,
          notes: result.entry.notes,
          status: result.entry.status,
          estimatedWaitMins: result.entry.estimatedWaitMins,
          notifiedAt: null,
          seatedAt: null,
          createdAt: result.entry.createdAt.toISOString(),
        },
        partiesAhead: result.partiesAhead,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/waitlist error:", err);
    return NextResponse.json(
      { error: "Unable to join the waiting list right now. Please notify the host desk." },
      { status: 500 }
    );
  }
}

