import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

// Body: { order: [{ id, orderIndex }, ...] } — the admin page builder's
// drag-reorder sends the full new order for one page's blocks at once.
export async function PUT(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const { order } = (await req.json()) as { order: { id: string; orderIndex: number }[] };

  try {
    await prisma.$transaction(
      order.map(({ id, orderIndex }) =>
        prisma.pageBlock.update({ where: { id }, data: { orderIndex } })
      )
    );
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Reorder blocks failed", err);
    return NextResponse.json({ error: "Could not reorder blocks" }, { status: 400 });
  }
}
