import { makeCrudHandlers } from "@/lib/crudRoute";
import { prisma } from "@/lib/prisma";

const handlers = makeCrudHandlers(() => prisma.packingListItem as any, "packing list item");

export const GET = handlers.list;
export const POST = handlers.createOne;
