import { makeCrudHandlers } from "@/lib/crudRoute";
import { prisma } from "@/lib/prisma";

const handlers = makeCrudHandlers(() => prisma.regionalRailPass as any, "regional rail pass");

export const GET = handlers.list;
export const POST = handlers.createOne;
