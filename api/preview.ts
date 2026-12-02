import { route, HttpError, queryParam } from "./_lib/http.js";
import { requireAdmin } from "./_lib/auth.js";
import { parseOpenGraph } from "./_lib/linkPreview.js";
import { isHttpUrl } from "./_lib/validate.js";

export default route({
  // Kun eier: hent tittel/bilde fra en lenke man limer inn
  GET: async (req, res) => {
    await requireAdmin(req);
    const url = queryParam(req, "url");
    if (!isHttpUrl(url)) throw new HttpError(400, "Ugyldig lenke");

    const page = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; OnskelisteBot/1.0)", Accept: "text/html" },
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
    }).catch(() => null);
    if (!page?.ok) throw new HttpError(502, "Klarte ikke å hente siden");

    const html = (await page.text()).slice(0, 500_000);
    return res.status(200).json(parseOpenGraph(html, page.url || url));
  },
});
