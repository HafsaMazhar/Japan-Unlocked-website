import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

type Delegate = {
  findMany: (args?: any) => Promise<any>;
  findUnique: (args: any) => Promise<any>;
  create: (args: any) => Promise<any>;
  update: (args: any) => Promise<any>;
  delete: (args: any) => Promise<any>;
};

/**
 * Builds { list, createOne, getOne, updateOne, deleteOne } handlers for a
 * flat reference-data table. Covers spec §3's repeated
 * "GET/POST/PUT/DELETE /api/<entity>[/:id]" pattern in one place.
 *
 * Usage in a route.ts:
 *   const handlers = makeCrudHandlers(() => prisma.railRoute, "rail route");
 *   export const GET = handlers.list;
 *   export const POST = handlers.createOne;
 * and in [id]/route.ts:
 *   export const GET = handlers.getOne;
 *   export const PUT = handlers.updateOne;
 *   export const DELETE = handlers.deleteOne;
 */
export function makeCrudHandlers(getDelegate: () => Delegate, entityLabel: string) {
  async function list(req: NextRequest) {
    const delegate = getDelegate();
    const items = await delegate.findMany({ orderBy: { updatedAt: "desc" } }).catch(() =>
      // fall back for models without updatedAt (e.g. currency_rates_historical)
      delegate.findMany()
    );
    return NextResponse.json({ items });
  }

  async function createOne(req: NextRequest) {
    const denied = requireAdmin(req);
    if (denied) return denied;

    const body = await req.json();
    const delegate = getDelegate();
    try {
      const item = await delegate.create({ data: body });
      return NextResponse.json({ item }, { status: 201 });
    } catch (err) {
      console.error(`Create ${entityLabel} failed`, err);
      return NextResponse.json({ error: `Could not create ${entityLabel}` }, { status: 400 });
    }
  }

  async function getOne(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const delegate = getDelegate();
    const item = await delegate.findUnique({ where: { id } });
    if (!item) return NextResponse.json({ error: `${entityLabel} not found` }, { status: 404 });
    return NextResponse.json({ item });
  }

  async function updateOne(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const denied = requireAdmin(req);
    if (denied) return denied;

    const { id } = await params;
    const body = await req.json();
    const delegate = getDelegate();
    try {
      const item = await delegate.update({ where: { id }, data: body });
      return NextResponse.json({ item });
    } catch (err) {
      console.error(`Update ${entityLabel} failed`, err);
      return NextResponse.json({ error: `Could not update ${entityLabel}` }, { status: 400 });
    }
  }

  async function deleteOne(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const denied = requireAdmin(req);
    if (denied) return denied;

    const { id } = await params;
    const delegate = getDelegate();
    try {
      await delegate.delete({ where: { id } });
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error(`Delete ${entityLabel} failed`, err);
      return NextResponse.json({ error: `Could not delete ${entityLabel}` }, { status: 400 });
    }
  }

  return { list, createOne, getOne, updateOne, deleteOne };
}
