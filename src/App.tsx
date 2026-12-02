import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "./lib/supabase";
import { api } from "./lib/api";
import type { NewWish, Wish } from "./types";
import { WishCard } from "./components/WishCard";
import { AdminPanel } from "./components/AdminPanel";
import { LoginForm } from "./components/LoginForm";

export default function App() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [showLogin, setShowLogin] = useState(window.location.pathname === "/logg-inn");

  useEffect(() => {
    api
      .listWishes()
      .then(setWishes)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  const isOwner = Boolean(session);

  async function handleAdd(wish: NewWish) {
    const created = await api.addWish(wish);
    setWishes((prev) => [created, ...prev]);
  }

  async function handleDelete(id: string) {
    if (!confirm("Fjerne dette ønsket?")) return;
    try {
      await api.deleteWish(id);
      setWishes((prev) => prev.filter((w) => w.id !== id));
    } catch (e) {
      alert((e as Error).message);
    }
  }

  return (
    <div className="page">
      <header className="hero">
        <p className="hero__eyebrow">Jul {new Date().getFullYear()}</p>
        <h1>Julies ønskeliste</h1>
        <p className="hero__lead">Her er tingene jeg ønsker meg til jul 🎄</p>
      </header>

      <main>
        {isOwner && <AdminPanel onAdd={handleAdd} existingUrls={wishes.map((w) => w.url)} />}

        {loading && <p className="muted center">Henter ønsker …</p>}
        {error && <p className="error center">{error}</p>}
        {!loading && !error && wishes.length === 0 && (
          <p className="muted center">Ønskelisten er tom – foreløpig!</p>
        )}

        <ul className="grid">
          {wishes.map((wish) => (
            <WishCard
              key={wish.id}
              wish={wish}
              onDelete={isOwner ? () => handleDelete(wish.id) : undefined}
            />
          ))}
        </ul>
      </main>

      <footer className="footer">
        {isOwner ? (
          <>
            <span>Logget inn som {session?.user.email}</span>
            <button className="link" onClick={() => supabase.auth.signOut()}>
              Logg ut
            </button>
          </>
        ) : showLogin ? (
          <LoginForm />
        ) : (
          <button className="link" onClick={() => setShowLogin(true)}>
            Eier? Logg inn
          </button>
        )}
      </footer>
    </div>
  );
}
