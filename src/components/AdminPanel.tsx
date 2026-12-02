import { useState, type FormEvent } from "react";
import { api } from "../lib/api";
import type { NewWish, ProductResult } from "../types";

interface Props {
  onAdd: (wish: NewWish) => Promise<void>;
  existingUrls: string[];
}

type Mode = "search" | "link";

export function AdminPanel({ onAdd, existingUrls }: Props) {
  const [mode, setMode] = useState<Mode>("search");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ProductResult[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState<Set<string>>(new Set());

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setBusy(true);
    setError(null);
    try {
      setResults(
        mode === "search" ? await api.search(query.trim()) : [await api.preview(query.trim())],
      );
    } catch (err) {
      setResults([]);
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function add(product: ProductResult) {
    try {
      await onAdd(product);
      setAdded((prev) => new Set(prev).add(product.url));
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <section className="admin">
      <div className="tabs" role="tablist">
        <button
          role="tab"
          aria-selected={mode === "search"}
          className={mode === "search" ? "active" : ""}
          onClick={() => { setMode("search"); setResults([]); }}
        >
          Søk etter produkt
        </button>
        <button
          role="tab"
          aria-selected={mode === "link"}
          className={mode === "link" ? "active" : ""}
          onClick={() => { setMode("link"); setResults([]); }}
        >
          Lim inn lenke
        </button>
      </div>

      <form className="search" onSubmit={submit}>
        <input
          type={mode === "search" ? "search" : "url"}
          placeholder={mode === "search" ? "F.eks. «Kindle Paperwhite»" : "https://…"}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={mode === "search" ? "Produktnavn" : "Produktlenke"}
        />
        <button type="submit" disabled={busy}>
          {busy ? "Søker …" : mode === "search" ? "Søk" : "Hent"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {results.length > 0 && (
        <ul className="results">
          {results.map((p) => {
            const isAdded = added.has(p.url) || existingUrls.includes(p.url);
            return (
              <li key={p.url} className="result">
                {p.image_url ? (
                  <img src={p.image_url} alt="" referrerPolicy="no-referrer" />
                ) : (
                  <span className="result__placeholder">🎁</span>
                )}
                <div className="result__info">
                  <a href={p.url} target="_blank" rel="noopener noreferrer">{p.title}</a>
                  <span className="muted">{[p.price, p.store].filter(Boolean).join(" · ")}</span>
                </div>
                <button onClick={() => add(p)} disabled={isAdded}>
                  {isAdded ? "Lagt til ✓" : "Legg til"}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
