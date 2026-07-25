import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// TODO before launch: rate-limiting + honeypot spam protection
// (explicit Layer 5 §4 requirement, checked in §9 QA checklist)

export async function POST(req: NextRequest) {
  const { email, honeypot } = await req.json();

  // Honeypot placeholder — a hidden field bots fill in, humans don't.
  // Wire the real field name to whatever the newsletter mockup form uses.
  if (honeypot) {
    return NextResponse.json({ ok: true }); // silently accept, don't tip off bots
  }

  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ error: "Valid email required" }, { status: 400 });
  }

  try {
    await prisma.newsletterSubscriber.upsert({
      where: { email },
      update: {},
      create: { email },
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Subscription failed" }, { status: 500 });
  }
}
