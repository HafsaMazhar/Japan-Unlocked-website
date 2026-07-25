import { makeCrudHandlers } from "@/lib/crudRoute";
import { prisma } from "@/lib/prisma";

const handlers = makeCrudHandlers(() => prisma.companyTimelineEntry as any, "company timeline entry");

export const GET = handlers.list;
export const POST = handlers.createOne;
