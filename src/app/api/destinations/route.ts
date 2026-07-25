import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const items = await prisma.destination.findMany({
    orderBy: { name: "asc" },
    include: { neighbourhoods: true, highlights: true },
  });
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const body = await req.json();
  try {
    const item = await prisma.destination.create({ data: body });
    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    console.error("Create destination failed", err);
    return NextResponse.json({ error: "Could not create destination" }, { status: 400 });
  }
}
