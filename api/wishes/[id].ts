import { route, HttpError, queryParam } from "../_lib/http.js";
import { requireAdmin } from "../_lib/auth.js";
import { getAdminClient } from "../_lib/supabase.js";

const UUID = /^[0-9a-f-]{36}$/i;

export default route({
  // Kun eier: slett et ønske
  DELETE: async (req, res) => {
    await requireAdmin(req);
    const id = queryParam(req, "id");
    if (!UUID.test(id)) throw new HttpError(400, "Ugyldig id");
    const { error } = await getAdminClient().from("wishes").delete().eq("id", id);
    if (error) throw error;
    return res.status(204).end();
  },
});
