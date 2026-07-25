import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { supabase, MEDIA_BUCKET } from "@/lib/supabase";
import { requireAdmin } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const denied = requireAdmin(req);
  if (denied) return denied;

  if (!supabase) {
    return NextResponse.json(
      { error: "Media storage not configured — set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY" },
      { status: 500 }
    );
  }

  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  const altText = (formData.get("altText") as string) ?? "";

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const ext = file.name.split(".").pop();
  const path = `${crypto.randomUUID()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(path, file, { contentType: file.type });

  if (uploadError) {
    console.error("Supabase upload failed", uploadError);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }

  const { data: publicUrlData } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path);

  const media = await prisma.media.create({
    data: {
      filename: file.name,
      url: publicUrlData.publicUrl,
      altText,
      format: file.type.split("/")[1] ?? "webp",
    },
  });

  return NextResponse.json({ item: media }, { status: 201 });
}
