import { makeCrudHandlers } from "@/lib/crudRoute";
import { prisma } from "@/lib/prisma";

const handlers = makeCrudHandlers(() => prisma.ryokanProperty as any, "ryokan property");

export const GET = handlers.list;
export const POST = handlers.createOne;
