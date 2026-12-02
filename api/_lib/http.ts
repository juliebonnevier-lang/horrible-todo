import type { VercelRequest, VercelResponse } from "@vercel/node";

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

type Handler = (req: VercelRequest, res: VercelResponse) => Promise<unknown>;

/** Pakker inn en handler med felles feilhåndtering og metode-sjekk. */
export function route(handlers: Partial<Record<string, Handler>>) {
  return async (req: VercelRequest, res: VercelResponse) => {
    const handler = handlers[req.method ?? "GET"];
    if (!handler) {
      res.setHeader("Allow", Object.keys(handlers).join(", "));
      return res.status(405).json({ error: "Metoden er ikke tillatt" });
    }
    try {
      await handler(req, res);
    } catch (err) {
      if (err instanceof HttpError) {
        return res.status(err.status).json({ error: err.message });
      }
      console.error(err);
      return res.status(500).json({ error: "Noe gikk galt på serveren" });
    }
  };
}

export function queryParam(req: VercelRequest, name: string): string {
  const value = req.query[name];
  return (Array.isArray(value) ? value[0] : value ?? "").trim();
}
