import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

if (!url || !anonKey) {
  console.warn("VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY mangler – innlogging vil ikke fungere.");
}

// Brukes kun til innlogging i frontend. All data går via /api.
export const supabase = createClient(url ?? "http://localhost", anonKey ?? "missing");
