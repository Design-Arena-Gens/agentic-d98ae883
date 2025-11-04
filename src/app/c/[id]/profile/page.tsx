import { decodeCampaign, toSlug } from "@/lib/campaign";

export const dynamic = "force-static";

export default function ProfilePage({ params }: { params: { id: string } }) {
  const config = decodeCampaign(params.id);
  const site = new URL(config.domainUrl);
  const headline = `${config.siteName} ? ${config.keywords.slice(0,3).join(", ")}`;

  const ld = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: config.siteName,
    url: config.domainUrl,
    description: config.description,
    sameAs: [config.domainUrl],
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 prose dark:prose-invert">
      <h1>{config.siteName}</h1>
      <p className="lead">{config.description}</p>
      <ul>
        <li>
          Website: <a href={config.domainUrl}>{site.hostname}</a>
        </li>
        {config.keywords.length > 0 && (
          <li>
            Topics: {config.keywords.map((k) => (
              <a key={k} href={`/t/${toSlug(k)}`} className="mr-2 underline">
                {k}
              </a>
            ))}
          </li>
        )}
      </ul>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <meta property="og:title" content={headline} />
      <meta property="og:description" content={config.description} />
      <meta property="og:type" content="website" />
    </div>
  );
}
