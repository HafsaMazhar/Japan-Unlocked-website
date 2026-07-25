import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

// Spec §3 uses `:slug` for the public GET and `:id` for admin PUT/DELETE.
// Same param handles both — GET resolves by slug, PUT/DELETE by id.

export async function GET(req: NextRequest, { params }: { params: Promise<{ idOrSlug: string }> }) {
  const { idOrSlug } = await params;
  const item = await prisma.destination.findUnique({
    where: { slug: idOrSlug },
    include: { neighbourhoods: { orderBy: { orderIndex: "asc" } }, highlights: { orderBy: { orderIndex: "asc" } } },
  });
  if (!item) return NextResponse.json({ error: "Destination not found" }, { status: 404 });
  return NextResponse.json({ item });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ idOrSlug: string }> }) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const { idOrSlug } = await params;
  const body = await req.json();
  try {
    const item = await prisma.destination.update({ where: { id: idOrSlug }, data: body });
    return NextResponse.json({ item });
  } catch (err) {
    console.error("Update destination failed", err);
    return NextResponse.json({ error: "Could not update destination" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ idOrSlug: string }> }) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const { idOrSlug } = await params;
  try {
    await prisma.destination.delete({ where: { id: idOrSlug } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete destination failed", err);
    return NextResponse.json({ error: "Could not delete destination" }, { status: 400 });
  }
}
