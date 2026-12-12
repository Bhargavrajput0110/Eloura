import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma, hasDatabaseUrl } from "@/lib/prisma";
import { ADMIN_COOKIE_NAME, signAdminToken } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const limited = checkRateLimit(request, "admin-login", 5, 60_000);
  if (limited) return limited;

  try {
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "").trim();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    let authenticatedUser: { id: string; email: string; name: string } | null = null;

    if (hasDatabaseUrl) {
      try {
        const user = await prisma.adminUser.findUnique({ where: { email } });
        if (user) {
          const valid = await bcrypt.compare(password, user.passwordHash);
          if (!valid) {
            return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
          }
          authenticatedUser = { id: user.id, email: user.email, name: user.name };
        }
      } catch (dbErr) {
        console.error("DB lookup failed during login, falling back to default admin check:", dbErr);
      }
    }

    // Fallback check if DB env var isn't set in Vercel yet or user table wasn't seeded
    if (!authenticatedUser) {
      const fallbackEmail = (process.env.ADMIN_EMAIL || "admin@eloura.com").toLowerCase();
      const fallbackPass = process.env.ADMIN_PASSWORD || "eloura2026";
      if (email === fallbackEmail && password === fallbackPass) {
        authenticatedUser = {
          id: "eloura-default-admin",
          email: fallbackEmail,
          name: "Elóura Desk",
        };
      } else {
        return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
      }
    }

    const token = signAdminToken({
      userId: authenticatedUser.id,
      email: authenticatedUser.email,
      name: authenticatedUser.name,
    });

    const response = NextResponse.json({ user: authenticatedUser });
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Unable to sign in." }, { status: 500 });
  }
}
