import { makeCrudHandlers } from "@/lib/crudRoute";
import { prisma } from "@/lib/prisma";

const handlers = makeCrudHandlers(() => prisma.festivalEvent as any, "festival");

export const GET = handlers.list;
export const POST = handlers.createOne;
