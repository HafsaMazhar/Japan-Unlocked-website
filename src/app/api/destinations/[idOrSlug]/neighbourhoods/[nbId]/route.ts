import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ nbId: string }> }) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const { nbId } = await params;
  const body = await req.json();
  try {
    const item = await prisma.destinationNeighbourhood.update({ where: { id: nbId }, data: body });
    return NextResponse.json({ item });
  } catch (err) {
    console.error("Update neighbourhood failed", err);
    return NextResponse.json({ error: "Could not update neighbourhood" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ nbId: string }> }) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const { nbId } = await params;
  try {
    await prisma.destinationNeighbourhood.delete({ where: { id: nbId } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete neighbourhood failed", err);
    return NextResponse.json({ error: "Could not delete neighbourhood" }, { status: 400 });
  }
}
