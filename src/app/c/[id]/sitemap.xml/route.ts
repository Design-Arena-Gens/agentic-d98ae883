import { NextResponse } from "next/server";
import { decodeCampaign } from "@/lib/campaign";

export const dynamic = "force-dynamic";

export async function GET(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const config = decodeCampaign(id);
  const base = new URL(req.url);
  const origin = `${base.protocol}//${base.host}`;

  const urls = [
    `${origin}/c/${id}`,
    `${origin}/c/${id}/profile`,
    `${origin}/c/${id}/feed`,
    ...Array.from({ length: config.numPages }, (_, i) => `${origin}/c/${id}/links/${i + 1}`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${urls
      .map(
        (u) => `
      <url>
        <loc>${u}</loc>
      </url>`
      )
      .join("\n")}
  </urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
