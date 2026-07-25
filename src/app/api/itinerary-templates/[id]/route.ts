import { makeCrudHandlers } from "@/lib/crudRoute";
import { prisma } from "@/lib/prisma";

const handlers = makeCrudHandlers(() => prisma.itineraryStyleTemplate as any, "itinerary style template");

export const GET = handlers.getOne;
export const PUT = handlers.updateOne;
export const DELETE = handlers.deleteOne;
