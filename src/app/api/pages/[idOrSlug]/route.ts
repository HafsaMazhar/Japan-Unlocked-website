import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET(req: NextRequest, { params }: { params: Promise<{ idOrSlug: string }> }) {
  const { idOrSlug } = await params;
  const item = await prisma.page.findUnique({
    where: { slug: idOrSlug },
    include: { blocks: { orderBy: { orderIndex: "asc" } } },
  });
  if (!item) return NextResponse.json({ error: "Page not found" }, { status: 404 });
  return NextResponse.json({ item });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ idOrSlug: string }> }) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const { idOrSlug } = await params;
  const body = await req.json();
  try {
    const item = await prisma.page.update({ where: { id: idOrSlug }, data: body });
    return NextResponse.json({ item });
  } catch (err) {
    console.error("Update page failed", err);
    return NextResponse.json({ error: "Could not update page" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ idOrSlug: string }> }) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const { idOrSlug } = await params;
  try {
    await prisma.page.delete({ where: { id: idOrSlug } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete page failed", err);
    return NextResponse.json({ error: "Could not delete page" }, { status: 400 });
  }
}
