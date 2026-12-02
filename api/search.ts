import { route, HttpError, queryParam } from "./_lib/http.js";
import { requireAdmin } from "./_lib/auth.js";
import { searchProducts } from "./_lib/productSearch.js";

export default route({
  // Kun eier: søk etter produkter på navn
  GET: async (req, res) => {
    await requireAdmin(req);
    const q = queryParam(req, "q");
    if (q.length < 2) throw new HttpError(400, "Skriv minst to tegn");
    const key = process.env.SERPAPI_KEY;
    if (!key) throw new HttpError(500, "SERPAPI_KEY mangler på serveren");
    return res.status(200).json(await searchProducts(q, key));
  },
});
