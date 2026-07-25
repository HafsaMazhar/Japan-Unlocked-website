import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

// Maps a ContentVersion.entityType string to its Prisma delegate.
// Extend this map as more entities get version-snapshotting wired in
// (see lib/versioning.ts — TODO, not yet called from every update route).
const ENTITY_DELEGATES: Record<string, any> = {
  page: prisma.page,
  destination: prisma.destination,
  ryokanProperty: prisma.ryokanProperty,
  touristTaxRule: prisma.touristTaxRule,
  seasonalForecast: prisma.seasonalForecast,
  holidayPeriod: prisma.holidayPeriod,
};

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ entityType: string; entityId: string; versionId: string }> }
) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const { entityType, entityId, versionId } = await params;

  const delegate = ENTITY_DELEGATES[entityType];
  if (!delegate) {
    return NextResponse.json({ error: `Unknown entity type: ${entityType}` }, { status: 400 });
  }

  const version = await prisma.contentVersion.findUnique({ where: { id: versionId } });
  if (!version || version.entityId !== entityId) {
    return NextResponse.json({ error: "Version not found" }, { status: 404 });
  }

  try {
    const restored = await delegate.update({
      where: { id: entityId },
      data: version.snapshot as object,
    });
    return NextResponse.json({ item: restored });
  } catch (err) {
    console.error("Rollback failed", err);
    return NextResponse.json({ error: "Rollback failed" }, { status: 400 });
  }
}
