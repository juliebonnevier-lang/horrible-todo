import { supabase } from "./supabase";
import type { NewWish, ProductResult, Wish } from "../types";

async function request<T>(path: string, init: RequestInit = {}, auth = false): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body) headers.set("Content-Type", "application/json");
  if (auth) {
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }
  const res = await fetch(path, { ...init, headers });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `Feil ${res.status}`);
  }
  return res.status === 204 ? (undefined as T) : res.json();
}

export const api = {
  listWishes: () => request<Wish[]>("/api/wishes"),
  addWish: (wish: NewWish) =>
    request<Wish>("/api/wishes", { method: "POST", body: JSON.stringify(wish) }, true),
  deleteWish: (id: string) =>
    request<void>(`/api/wishes/${encodeURIComponent(id)}`, { method: "DELETE" }, true),
  search: (q: string) =>
    request<ProductResult[]>(`/api/search?q=${encodeURIComponent(q)}`, {}, true),
  preview: (url: string) =>
    request<ProductResult>(`/api/preview?url=${encodeURIComponent(url)}`, {}, true),
};
