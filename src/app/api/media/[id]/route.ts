import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const { id } = await params;
  const { altText } = await req.json();
  try {
    const item = await prisma.media.update({ where: { id }, data: { altText } });
    return NextResponse.json({ item });
  } catch (err) {
    console.error("Update media failed", err);
    return NextResponse.json({ error: "Could not update media" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const { id } = await params;
  try {
    await prisma.media.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete media failed", err);
    return NextResponse.json({ error: "Could not delete media" }, { status: 400 });
  }
}
