import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ entityType: string; entityId: string }> }
) {
  const { entityType, entityId } = await params;
  // "min. last 5 per entity" per spec §2 — take a few more in case of gaps
  const items = await prisma.contentVersion.findMany({
    where: { entityType, entityId },
    orderBy: { createdAt: "desc" },
    take: 10,
  });
  return NextResponse.json({ items });
}
