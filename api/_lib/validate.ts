export interface WishInput {
  title: string;
  url: string;
  image_url: string | null;
  price: string | null;
  store: string | null;
  note: string | null;
}

function isHttpUrl(value: string): boolean {
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

function optionalString(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, max) : null;
}

/** Validerer og normaliserer input fra klienten. Kaster med norsk feilmelding. */
export function parseWishInput(body: unknown): WishInput {
  if (!body || typeof body !== "object") throw new Error("Mangler data");
  const b = body as Record<string, unknown>;

  const title = optionalString(b.title, 300);
  if (!title) throw new Error("Tittel er påkrevd");

  const url = optionalString(b.url, 2000);
  if (!url || !isHttpUrl(url)) throw new Error("Lenken må være en gyldig http(s)-adresse");

  const image_url = optionalString(b.image_url, 2000);
  if (image_url && !isHttpUrl(image_url)) throw new Error("Bildelenken er ugyldig");

  return {
    title,
    url,
    image_url,
    price: optionalString(b.price, 50),
    store: optionalString(b.store, 100),
    note: optionalString(b.note, 500),
  };
}

export { isHttpUrl };
