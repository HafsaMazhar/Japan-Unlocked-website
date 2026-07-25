import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ hId: string }> }) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const { hId } = await params;
  const body = await req.json();
  try {
    const item = await prisma.destinationHighlight.update({ where: { id: hId }, data: body });
    return NextResponse.json({ item });
  } catch (err) {
    console.error("Update highlight failed", err);
    return NextResponse.json({ error: "Could not update highlight" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ hId: string }> }) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const { hId } = await params;
  try {
    await prisma.destinationHighlight.delete({ where: { id: hId } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete highlight failed", err);
    return NextResponse.json({ error: "Could not delete highlight" }, { status: 400 });
  }
}
