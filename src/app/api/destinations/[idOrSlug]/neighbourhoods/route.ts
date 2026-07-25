import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function POST(req: NextRequest, { params }: { params: Promise<{ idOrSlug: string }> }) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const { idOrSlug } = await params;
  const body = await req.json();
  try {
    const item = await prisma.destinationNeighbourhood.create({
      data: { ...body, destinationId: idOrSlug },
    });
    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    console.error("Create neighbourhood failed", err);
    return NextResponse.json({ error: "Could not create neighbourhood" }, { status: 400 });
  }
}
