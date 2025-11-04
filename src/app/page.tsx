"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { encodeCampaign } from "@/lib/campaign";

export default function Home() {
  const router = useRouter();
  const [domainUrl, setDomainUrl] = useState("");
  const [siteName, setSiteName] = useState("");
  const [description, setDescription] = useState("");
  const [keywords, setKeywords] = useState("");
  const [numPages, setNumPages] = useState(20);

  const isValid = useMemo(() => /^https?:\/\//.test(domainUrl.trim()), [domainUrl]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    const id = encodeCampaign({
      domainUrl,
      siteName: siteName || new URL(domainUrl).hostname.replace(/^www\./, ""),
      description,
      keywords: keywords.split(",").map((k) => k.trim()).filter(Boolean),
      numPages: Number(numPages) || 20,
    });
    router.push(`/c/${id}`);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black px-4">
      <main className="w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-10">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Backlink Automation Agent
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Generate a crawlable campaign with multiple themed pages that
          link back to your website. Fill the form and we will create
          public pages under this domain for search engines to index.
        </p>

        <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 gap-5">
          <div>
            <label className="block text-sm font-medium text-zinc-800 dark:text-zinc-200">
              Website URL
            </label>
            <input
              type="url"
              placeholder="https://yourdomain.com"
              value={domainUrl}
              onChange={(e) => setDomainUrl(e.target.value)}
              required
              className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-800 dark:text-zinc-200">
                Site name (optional)
              </label>
              <input
                type="text"
                placeholder="Your Brand"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-800 dark:text-zinc-200">
                Keywords (comma separated)
              </label>
              <input
                type="text"
                placeholder="saas, analytics, growth marketing"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-800 dark:text-zinc-200">
              Description (optional)
            </label>
            <textarea
              placeholder="Short description of your site"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-zinc-800 dark:text-zinc-200">
                Number of pages
              </label>
              <input
                type="number"
                min={1}
                max={100}
                value={numPages}
                onChange={(e) => setNumPages(parseInt(e.target.value || "0", 10))}
                className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!isValid}
            className="mt-2 inline-flex items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Create backlink campaign
          </button>
        </form>
      </main>
    </div>
  );
}
