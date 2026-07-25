import { makeCrudHandlers } from "@/lib/crudRoute";
import { prisma } from "@/lib/prisma";

const handlers = makeCrudHandlers(() => prisma.affiliatePartner as any, "affiliate partner");

export const GET = handlers.list;
export const POST = handlers.createOne;
