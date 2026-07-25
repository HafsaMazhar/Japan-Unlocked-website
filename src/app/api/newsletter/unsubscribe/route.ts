import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const { email } = await req.json();
  if (!email) {
    return NextResponse.json({ error: "Email required" }, { status: 400 });
  }

  try {
    await prisma.newsletterSubscriber.update({
      where: { email },
      data: { status: "unsubscribed" },
    });
    return NextResponse.json({ ok: true });
  } catch {
    // Don't leak whether the email exists in the list
    return NextResponse.json({ ok: true });
  }
}
