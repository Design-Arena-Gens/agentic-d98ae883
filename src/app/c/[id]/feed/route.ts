import { NextResponse } from "next/server";
import { decodeCampaign, generateAnchorTexts } from "@/lib/campaign";

export const dynamic = "force-dynamic";

export async function GET(req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const config = decodeCampaign(id);
  const anchors = generateAnchorTexts(config);
  const origin = new URL(req.url).origin;

  const items = Array.from({ length: config.numPages }, (_, i) => {
    const anchor = anchors[i % anchors.length] || config.siteName;
    const topic = config.keywords[i % Math.max(1, config.keywords.length)] || config.siteName;
    const link = `${origin}/c/${id}/links/${i + 1}`;
    return { anchor, topic, link, i };
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0">
    <channel>
      <title>${escapeXml(config.siteName)} ? Backlink Feed</title>
      <link>${escapeXml(config.domainUrl)}</link>
      <description>${escapeXml(config.description)}</description>
      ${items
        .map(
          (it) => `
        <item>
          <title>${escapeXml(`${config.siteName} ? ${it.topic} (${it.i + 1})`)}</title>
          <link>${escapeXml(it.link)}</link>
          <guid>${escapeXml(it.link)}</guid>
          <description>${escapeXml(`Visit ${config.domainUrl} ? ${it.anchor}`)}</description>
        </item>`
        )
        .join("\n")}
    </channel>
  </rss>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}

function escapeXml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
