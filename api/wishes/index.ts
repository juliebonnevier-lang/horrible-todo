import { route, HttpError } from "../_lib/http.js";
import { requireAdmin } from "../_lib/auth.js";
import { getAdminClient } from "../_lib/supabase.js";
import { parseWishInput } from "../_lib/validate.js";

export default route({
  // Offentlig: hent alle ønsker
  GET: async (_req, res) => {
    const { data, error } = await getAdminClient()
      .from("wishes")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    res.setHeader("Cache-Control", "s-maxage=30, stale-while-revalidate=300");
    return res.status(200).json(data);
  },

  // Kun eier: legg til et ønske
  POST: async (req, res) => {
    await requireAdmin(req);
    let input;
    try {
      input = parseWishInput(req.body);
    } catch (e) {
      throw new HttpError(400, (e as Error).message);
    }
    const { data, error } = await getAdminClient().from("wishes").insert(input).select().single();
    if (error) throw error;
    return res.status(201).json(data);
  },
});
