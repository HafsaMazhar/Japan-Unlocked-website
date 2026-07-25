import { makeCrudHandlers } from "@/lib/crudRoute";
import { prisma } from "@/lib/prisma";

const handlers = makeCrudHandlers(() => prisma.routeSplitterTemplate as any, "route splitter template");

export const GET = handlers.list;
export const POST = handlers.createOne;
