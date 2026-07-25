import { prisma } from "@/lib/prisma";
import { TOOL_ROUTES } from "@/lib/toolRoutes";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://japanunlocked.com";

export async function GET() {
  const [pages, destinations] = await Promise.all([
    prisma.page.findMany({ where: { status: "published" }, select: { slug: true, updatedAt: true } }),
    prisma.destination.findMany({
      where: { guideStatus: "published" },
      select: { slug: true, updatedAt: true },
    }),
  ]);

  const urls: { loc: string; lastmod?: string }[] = [
    { loc: `${SITE_URL}/` },
    ...pages.map((p) => ({ loc: `${SITE_URL}/${p.slug}`, lastmod: p.updatedAt.toISOString() })),
    ...destinations.map((d) => ({
      loc: `${SITE_URL}/destinations/${d.slug}`,
      lastmod: d.updatedAt.toISOString(),
    })),
    ...TOOL_ROUTES.map((route) => ({ loc: `${SITE_URL}${route}` })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    ${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
