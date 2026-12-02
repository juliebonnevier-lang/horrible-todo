import type { ProductResult } from "./productSearch.js";

function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function metaContent(html: string, key: string): string | null {
  // Håndterer både property="..." content="..." og omvendt rekkefølge
  const patterns = [
    new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]*content=["']([^"']*)["']`, "i"),
    new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*(?:property|name)=["']${key}["']`, "i"),
  ];
  for (const re of patterns) {
    const m = html.match(re);
    if (m?.[1]) return decodeEntities(m[1].trim());
  }
  return null;
}

/** Henter tittel, bilde og pris fra Open Graph-taggene på en produktside. */
export function parseOpenGraph(html: string, pageUrl: string): ProductResult {
  const title =
    metaContent(html, "og:title") ??
    metaContent(html, "twitter:title") ??
    decodeEntities(html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim() ?? "");

  let image = metaContent(html, "og:image") ?? metaContent(html, "twitter:image");
  if (image) {
    try {
      image = new URL(image, pageUrl).toString();
    } catch {
      image = null;
    }
  }

  const amount = metaContent(html, "product:price:amount") ?? metaContent(html, "og:price:amount");
  const currency =
    metaContent(html, "product:price:currency") ?? metaContent(html, "og:price:currency") ?? "";

  return {
    title: title || pageUrl,
    url: pageUrl,
    image_url: image,
    price: amount ? `${amount} ${currency}`.trim() : null,
    store: metaContent(html, "og:site_name") ?? new URL(pageUrl).hostname.replace(/^www\./, ""),
  };
}
