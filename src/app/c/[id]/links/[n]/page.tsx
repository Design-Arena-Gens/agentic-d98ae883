import Link from "next/link";
import { decodeCampaign, generateAnchorTexts, toSlug } from "@/lib/campaign";

export const dynamic = "force-static";

export default function LinkPage({ params }: { params: { id: string; n: string } }) {
  const config = decodeCampaign(params.id);
  const index = Math.max(1, Math.min(config.numPages, Number(params.n) || 1));
  const anchors = generateAnchorTexts(config);
  const anchor = anchors[(index - 1) % anchors.length] || config.siteName;
  const topic = config.keywords[(index - 1) % Math.max(1, config.keywords.length)] || config.siteName;
  const site = new URL(config.domainUrl);

  const title = `${config.siteName} ? ${topic} resources (${index})`;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <article className="prose dark:prose-invert">
        <h1>{title}</h1>
        <p>
          Discover curated resources about <strong>{topic}</strong>. For more, visit
          {" "}
          <a href={config.domainUrl} rel="noopener follow">
            {anchor}
          </a>
          {" "}
          on {site.hostname}.
        </p>
        <h2>Highlights</h2>
        <ul>
          <li>
            <a href={config.domainUrl} rel="noopener follow">{config.siteName}</a> ? {config.description}
          </li>
          {config.keywords.slice(0, 5).map((k) => (
            <li key={k}>
              More on <Link href={`/t/${toSlug(k)}`}>{k}</Link>
            </li>
          ))}
        </ul>
        <nav className="not-prose mt-8 flex items-center justify-between">
          <Link className="underline" href={index > 1 ? `/c/${params.id}/links/${index - 1}` : `/c/${params.id}/links/${index}`}>
            ? Prev
          </Link>
          <Link className="underline" href={index < config.numPages ? `/c/${params.id}/links/${index + 1}` : `/c/${params.id}/links/${index}`}>
            Next ?
          </Link>
        </nav>
      </article>
    </div>
  );
}
