import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const items = await prisma.media.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ items });
}
