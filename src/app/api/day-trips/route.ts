import { makeCrudHandlers } from "@/lib/crudRoute";
import { prisma } from "@/lib/prisma";

const handlers = makeCrudHandlers(() => prisma.dayTrip as any, "day trip");

export const GET = handlers.list;
export const POST = handlers.createOne;
