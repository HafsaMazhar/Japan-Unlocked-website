import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ blockId: string }> }) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const { blockId } = await params;
  const body = await req.json();
  try {
    const item = await prisma.pageBlock.update({ where: { id: blockId }, data: body });
    return NextResponse.json({ item });
  } catch (err) {
    console.error("Update block failed", err);
    return NextResponse.json({ error: "Could not update block" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ blockId: string }> }) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const { blockId } = await params;
  try {
    await prisma.pageBlock.delete({ where: { id: blockId } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete block failed", err);
    return NextResponse.json({ error: "Could not delete block" }, { status: 400 });
  }
}
