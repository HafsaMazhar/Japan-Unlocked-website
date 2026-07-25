import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, requireAdmin } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const items = await prisma.user.findMany({
    select: { id: true, email: true, role: true, createdAt: true, lastLoginAt: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  const { email, password, role } = await req.json();
  if (!email || !password) {
    return NextResponse.json({ error: "Email and password required" }, { status: 400 });
  }

  try {
    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: { email, passwordHash, role: role || "admin" },
      select: { id: true, email: true, role: true, createdAt: true },
    });
    return NextResponse.json({ item: user }, { status: 201 });
  } catch (err) {
    console.error("Create user failed", err);
    return NextResponse.json({ error: "Could not create user — email may already exist" }, { status: 400 });
  }
}
