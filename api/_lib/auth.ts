import type { VercelRequest } from "@vercel/node";
import { getAdminClient } from "./supabase.js";
import { HttpError } from "./http.js";

export function isAdminEmail(email: string | undefined | null, adminEmail: string | undefined): boolean {
  if (!email || !adminEmail) return false;
  return email.trim().toLowerCase() === adminEmail.trim().toLowerCase();
}

/**
 * Verifiserer Supabase-tokenet i Authorization-headeren og sjekker
 * at brukeren er eieren av ønskelisten (ADMIN_EMAIL).
 */
export async function requireAdmin(req: VercelRequest): Promise<void> {
  const header = req.headers.authorization ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token) throw new HttpError(401, "Du må være logget inn");

  const { data, error } = await getAdminClient().auth.getUser(token);
  if (error || !data.user) throw new HttpError(401, "Ugyldig innlogging");

  if (!isAdminEmail(data.user.email, process.env.ADMIN_EMAIL)) {
    throw new HttpError(403, "Kun eieren av ønskelisten kan gjøre dette");
  }
}
