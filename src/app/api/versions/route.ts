import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const entityType = req.nextUrl.searchParams.get("entityType") ?? undefined;
  const items = await prisma.contentVersion.findMany({
    where: entityType ? { entityType } : undefined,
    orderBy: { createdAt: "desc" },
    take: 100,
    include: { editedBy: { select: { email: true } } },
  });
  return NextResponse.json({ items });
}
