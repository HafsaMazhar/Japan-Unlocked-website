import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  // Fail loudly at import time in dev rather than silently signing with "undefined"
  console.warn("JWT_SECRET is not set — set it in .env before deploying.");
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export function signAdminToken(payload: { id: string; email: string; role: string }): string {
  return jwt.sign(payload, JWT_SECRET as string, { expiresIn: "8h" });
}

export function verifyAdminToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET as string);
  } catch {
    return null;
  }
}

/**
 * Call at the top of any write-operation route handler (POST/PUT/DELETE)
 * that only admins should reach. Returns a 401 NextResponse if the request
 * isn't authenticated, or null if it's fine to proceed.
 *
 * Usage:
 *   const denied = requireAdmin(req);
 *   if (denied) return denied;
 */
export function requireAdmin(req: NextRequest): NextResponse | null {
  const token = req.cookies.get("admin_session")?.value;
  const valid = token ? verifyAdminToken(token) : null;
  if (!valid) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }
  return null;
}
