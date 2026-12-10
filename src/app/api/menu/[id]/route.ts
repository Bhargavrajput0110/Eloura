import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await request.json();

    const item = await prisma.menuItem.update({
      where: { id },
      data: {
        ...(body.name !== undefined ? { name: String(body.name).trim() } : {}),
        ...(body.description !== undefined ? { description: String(body.description).trim() } : {}),
        ...(body.price !== undefined ? { price: Math.max(0, Math.round(Number(body.price) || 0)) } : {}),
        ...(body.dietary !== undefined ? { dietary: String(body.dietary) } : {}),
        ...(body.isSignature !== undefined ? { isSignature: Boolean(body.isSignature) } : {}),
        ...(body.isSpicy !== undefined ? { isSpicy: Boolean(body.isSpicy) } : {}),
        ...(body.isJain !== undefined ? { isJain: Boolean(body.isJain) } : {}),
        ...(body.isAvailable !== undefined ? { isAvailable: Boolean(body.isAvailable) } : {}),
        ...(body.categoryId !== undefined ? { categoryId: String(body.categoryId) } : {}),
      },
    });
    return NextResponse.json({ item });
  } catch (err) {
    console.error("PATCH /api/menu/[id] error:", err);
    return NextResponse.json({ error: "Failed to update menu item" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    await prisma.menuItem.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/menu/[id] error:", err);
    return NextResponse.json({ error: "Failed to delete menu item" }, { status: 500 });
  }
}
