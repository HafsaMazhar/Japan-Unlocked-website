import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

// Spec §3: GET/POST /api/currency-rates/historical — annual snapshot rows,
// separate from the live/manual currency_rates table.
export async function GET() {
  const items = await prisma.currencyRateHistorical.findMany({
    orderBy: [{ currencyCode: "asc" }, { year: "asc" }],
  });
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const body = await req.json();
  try {
    const item = await prisma.currencyRateHistorical.create({ data: body });
    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    console.error("Create historical rate failed", err);
    return NextResponse.json({ error: "Could not create historical rate" }, { status: 400 });
  }
}
