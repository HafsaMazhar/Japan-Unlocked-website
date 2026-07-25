import { makeCrudHandlers } from "@/lib/crudRoute";
import { prisma } from "@/lib/prisma";

const handlers = makeCrudHandlers(() => prisma.seasonalForecast as any, "seasonal forecast");

export const GET = handlers.list;
export const POST = handlers.createOne;
