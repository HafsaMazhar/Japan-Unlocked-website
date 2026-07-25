import { makeCrudHandlers } from "@/lib/crudRoute";
import { prisma } from "@/lib/prisma";

const handlers = makeCrudHandlers(() => prisma.holidayPeriod as any, "holiday period");

export const GET = handlers.getOne;
export const PUT = handlers.updateOne;
export const DELETE = handlers.deleteOne;
