import { useState, type FormEvent } from "react";
import { supabase } from "../lib/supabase";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    const { error } = await supabase.auth.signInWithOtp({
      email,
      // Ingen nye brukere kan opprettes – kun den eksisterende eier-kontoen.
      options: { shouldCreateUser: false, emailRedirectTo: window.location.origin },
    });
    if (error) {
      setStatus("error");
      setMessage("Kunne ikke sende innloggingslenke.");
    } else {
      setStatus("sent");
      setMessage("Sjekk e-posten din for innloggingslenke ✉️");
    }
  }

  if (status === "sent") return <p>{message}</p>;

  return (
    <form className="login" onSubmit={submit}>
      <input
        type="email"
        required
        placeholder="E-post"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-label="E-post"
      />
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sender …" : "Send innloggingslenke"}
      </button>
      {status === "error" && <p className="error">{message}</p>}
    </form>
  );
}
