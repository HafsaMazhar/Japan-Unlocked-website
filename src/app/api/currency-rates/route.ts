import { makeCrudHandlers } from "@/lib/crudRoute";
import { prisma } from "@/lib/prisma";

const handlers = makeCrudHandlers(() => prisma.currencyRate as any, "currency rate");

export const GET = handlers.list;
export const POST = handlers.createOne;
