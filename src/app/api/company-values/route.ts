import { makeCrudHandlers } from "@/lib/crudRoute";
import { prisma } from "@/lib/prisma";

const handlers = makeCrudHandlers(() => prisma.companyValue as any, "company value");

export const GET = handlers.list;
export const POST = handlers.createOne;
