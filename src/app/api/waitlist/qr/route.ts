import { NextResponse } from "next/server";
import QRCode from "qrcode";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const targetUrl =
      searchParams.get("url")?.trim() || "https://eloura-sand.vercel.app/waitlist";

    const dataUrl = await QRCode.toDataURL(targetUrl, {
      width: 512,
      margin: 1,
      color: {
        dark: "#241612",
        light: "#FBF7F0",
      },
    });

    return NextResponse.json({ dataUrl, targetUrl });
  } catch (err) {
    console.error("GET /api/waitlist/qr error:", err);
    return NextResponse.json({ error: "Failed to generate QR code" }, { status: 500 });
  }
}

