import { makeCrudHandlers } from "@/lib/crudRoute";
import { prisma } from "@/lib/prisma";

const handlers = makeCrudHandlers(() => prisma.jrPassTier as any, "JR pass tier");

export const GET = handlers.list;
export const POST = handlers.createOne;
