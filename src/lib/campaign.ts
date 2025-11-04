export type CampaignConfig = {
  domainUrl: string;
  siteName: string;
  description: string;
  keywords: string[];
  numPages: number;
};

function base64UrlEncode(input: string): string {
  return Buffer.from(input, "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlDecode(input: string): string {
  const pad = input.length % 4 === 0 ? "" : "====".slice(input.length % 4);
  const normalized = input.replace(/-/g, "+").replace(/_/g, "/") + pad;
  return Buffer.from(normalized, "base64").toString("utf8");
}

export function encodeCampaign(config: CampaignConfig): string {
  const safeConfig = {
    ...config,
    domainUrl: normalizeUrl(config.domainUrl),
    keywords: config.keywords.map((k) => k.trim()).filter(Boolean).slice(0, 20),
    numPages: Math.max(1, Math.min(100, Math.floor(config.numPages || 10))),
  } satisfies CampaignConfig;
  return base64UrlEncode(JSON.stringify(safeConfig));
}

export function decodeCampaign(id: string): CampaignConfig {
  try {
    const json = base64UrlDecode(id);
    const parsed = JSON.parse(json) as CampaignConfig;
    // basic validation
    if (!parsed.domainUrl || !/^https?:\/\//.test(parsed.domainUrl)) {
      throw new Error("Invalid domainUrl");
    }
    parsed.keywords = Array.isArray(parsed.keywords) ? parsed.keywords : [];
    parsed.numPages = Math.max(1, Math.min(100, Math.floor(parsed.numPages || 10)));
    parsed.siteName = parsed.siteName || new URL(parsed.domainUrl).hostname;
    parsed.description = parsed.description || `${parsed.siteName} backlink campaign`;
    return parsed;
  } catch (err) {
    throw new Error("Invalid campaign id");
  }
}

export function normalizeUrl(url: string): string {
  try {
    const u = new URL(url.trim());
    u.hash = "";
    return u.toString().replace(/\/$/, "");
  } catch {
    return url;
  }
}

export function toSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function generateAnchorTexts(config: CampaignConfig): string[] {
  const base = new URL(config.domainUrl).hostname.replace(/^www\./, "");
  const anchors = new Set<string>([
    config.siteName,
    base,
    `${config.siteName} website`,
    `${config.siteName} official site`,
    config.description.slice(0, 60),
    ...config.keywords,
  ]);
  return Array.from(anchors).filter(Boolean).slice(0, 50);
}
