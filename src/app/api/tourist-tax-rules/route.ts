import { makeCrudHandlers } from "@/lib/crudRoute";
import { prisma } from "@/lib/prisma";

const handlers = makeCrudHandlers(() => prisma.touristTaxRule as any, "tourist tax rule");

export const GET = handlers.list;
export const POST = handlers.createOne;
