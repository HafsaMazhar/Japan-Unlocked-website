import { makeCrudHandlers } from "@/lib/crudRoute";
import { prisma } from "@/lib/prisma";

const handlers = makeCrudHandlers(() => prisma.railRoute as any, "rail route");

export const GET = handlers.list;
export const POST = handlers.createOne;
