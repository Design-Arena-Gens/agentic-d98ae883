import Link from "next/link";
import { decodeCampaign, generateAnchorTexts } from "@/lib/campaign";

export default function CampaignPage({ params }: { params: { id: string } }) {
  const config = decodeCampaign(params.id);
  const anchors = generateAnchorTexts(config);

  const linkPages = Array.from({ length: config.numPages }, (_, i) => i + 1);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        Campaign for {config.siteName}
      </h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Target: <a className="underline" href={config.domainUrl}>{config.domainUrl}</a>
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Card title="Public profile" href={`/c/${params.id}/profile`} desc="Brand profile with structured data" />
        <Card title="RSS feed" href={`/c/${params.id}/feed`} desc="Syndication feed linking to your site" />
        <Card title="Sitemap" href={`/c/${params.id}/sitemap.xml`} desc="XML sitemap for this campaign" />
        <Card title={`${config.numPages} link pages`} href={`/c/${params.id}/links/1`} desc="Auto-generated topical pages" />
      </div>

      <section className="mt-10">
        <h2 className="text-lg font-medium text-zinc-900 dark:text-zinc-100">Sample anchor texts</h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {anchors.slice(0, 12).map((a) => (
            <span key={a} className="rounded-full border border-zinc-300 px-3 py-1 text-sm dark:border-zinc-700">
              {a}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

function Card({ title, href, desc }: { title: string; href: string; desc: string }) {
  return (
    <Link href={href} className="rounded-lg border border-zinc-200 p-4 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900">
      <div className="text-base font-medium text-zinc-900 dark:text-zinc-100">{title}</div>
      <div className="text-sm text-zinc-600 dark:text-zinc-400">{desc}</div>
    </Link>
  );
}
