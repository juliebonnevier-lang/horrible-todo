export interface ProductResult {
  title: string;
  url: string;
  image_url: string | null;
  price: string | null;
  store: string | null;
}

interface SerpShoppingItem {
  title?: string;
  link?: string;
  product_link?: string;
  thumbnail?: string;
  serpapi_thumbnail?: string;
  price?: string;
  source?: string;
}

/** Gjør om SerpAPI (Google Shopping) sitt svar til vårt eget format. */
export function mapSerpApiResults(json: unknown, limit = 12): ProductResult[] {
  const items = (json as { shopping_results?: SerpShoppingItem[] })?.shopping_results ?? [];
  return items
    .map((item) => ({
      title: item.title?.trim() ?? "",
      url: item.link ?? item.product_link ?? "",
      image_url: item.thumbnail ?? item.serpapi_thumbnail ?? null,
      price: item.price ?? null,
      store: item.source ?? null,
    }))
    .filter((p) => p.title && p.url.startsWith("http"))
    .slice(0, limit);
}

/** Søker etter produkter i norske nettbutikker via Google Shopping (SerpAPI). */
export async function searchProducts(
  query: string,
  apiKey: string,
  fetchImpl: typeof fetch = fetch,
): Promise<ProductResult[]> {
  const params = new URLSearchParams({
    engine: "google_shopping",
    q: query,
    gl: "no",
    hl: "no",
    location: "Norway",
    api_key: apiKey,
  });
  const res = await fetchImpl(`https://serpapi.com/search.json?${params}`);
  if (!res.ok) throw new Error(`Produktsøket feilet (${res.status})`);
  return mapSerpApiResults(await res.json());
}
