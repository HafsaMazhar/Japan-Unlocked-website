import { makeCrudHandlers } from "@/lib/crudRoute";
import { prisma } from "@/lib/prisma";

const handlers = makeCrudHandlers(() => prisma.costOfLivingData as any, "cost of living entry");

export const GET = handlers.getOne;
export const PUT = handlers.updateOne;
export const DELETE = handlers.deleteOne;
