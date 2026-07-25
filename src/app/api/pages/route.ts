import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const items = await prisma.page.findMany({ orderBy: { updatedAt: "desc" } });
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const body = await req.json();
  try {
    const item = await prisma.page.create({ data: body });
    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    console.error("Create page failed", err);
    return NextResponse.json({ error: "Could not create page" }, { status: 400 });
  }
}
