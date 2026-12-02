# 🎄 Julies ønskeliste

En enkel nettside som viser alt jeg ønsker meg til jul – på **juliesonskeliste.no**.
Alle kan se listen, men bare jeg kan logge inn, søke etter produkter på navn og legge dem til
(med bilde og lenke).

## Tech stack

| Del | Teknologi |
| --- | --- |
| Versjonering | Git / GitHub |
| CI | GitHub Actions (`.github/workflows/ci.yml`): lint, typecheck, test, build + Supabase-migrasjoner |
| Frontend | React 19 + TypeScript (Vite) – `src/` |
| Backend | Node (Vercel serverless functions, TypeScript) – `api/` |
| Database / innlogging | Supabase (Postgres + Auth) – `supabase/` |
| Hosting | Vercel, eget domene `juliesonskeliste.no` |
| Produktsøk | Google Shopping via [SerpAPI](https://serpapi.com) (`gl=no`) |

## Arkitektur

```
Nettleser (React)
  │  GET  /api/wishes            ← offentlig
  │  POST /api/wishes            ← kun eier
  │  DELETE /api/wishes/:id      ← kun eier
  │  GET  /api/search?q=…        ← kun eier, søker i Google Shopping
  │  GET  /api/preview?url=…     ← kun eier, henter bilde/tittel fra en lenke
  ▼
Vercel-funksjoner (Node) ──► Supabase (tabell `wishes`)
```

**Sikkerhet – hvorfor bare jeg kan legge inn ting:**

1. Innlogging med magisk lenke (Supabase Auth), `shouldCreateUser: false` – ingen kan registrere seg.
2. Backend verifiserer Supabase-tokenet og sjekker at e-posten er lik `ADMIN_EMAIL`.
3. Row Level Security i databasen: alle kan *lese*, ingen kan *skrive* med den offentlige nøkkelen.
   Bare backend (med service role-nøkkel) kan skrive.

## Oppsett (én gang)

### 1. Supabase
1. Lag et prosjekt på [supabase.com](https://supabase.com).
2. Kjør `supabase/migrations/20261202000000_create_wishes.sql` i SQL-editoren
   (eller `supabase link` + `supabase db push`).
3. **Authentication → Users → Add user**: opprett brukeren din med e-postadressen din.
4. **Authentication → Sign In / Providers**: slå *av* «Allow new users to sign up».
5. **Authentication → URL Configuration**: sett Site URL til `https://juliesonskeliste.no`
   og legg til `http://localhost:3000` under Redirect URLs.

### 2. SerpAPI
Lag gratis konto på [serpapi.com](https://serpapi.com) og kopier API-nøkkelen.

### 3. Vercel
1. **Add New → Project** og importer dette GitHub-repoet (rammeverk: Vite oppdages automatisk).
2. Legg inn miljøvariablene fra `.env.example` under **Settings → Environment Variables**.
3. Vercel deployer automatisk: preview for hver PR, produksjon ved push til `main`.

### 4. Domenet juliesonskeliste.no
1. Kjøp domenet hos en norsk registrar (f.eks. Domeneshop, One.com).
2. I Vercel: **Settings → Domains → Add** `juliesonskeliste.no` (og `www.juliesonskeliste.no`).
3. Legg inn DNS-postene Vercel viser hos registraren
   (typisk `A @ 76.76.21.21` og `CNAME www cname.vercel-dns.com`).

### 5. GitHub Actions (valgfritt: automatiske migrasjoner)
Legg til repo-secrets `SUPABASE_ACCESS_TOKEN`, `SUPABASE_DB_PASSWORD` og `SUPABASE_PROJECT_ID`
for at nye migrasjoner skal pushes til Supabase ved merge til `main`.

## Lokal utvikling

```bash
npm install
cp .env.example .env.local    # fyll inn verdiene
npx vercel link               # første gang
npm run dev                   # kjører frontend + /api på http://localhost:3000
```

Andre kommandoer: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.

## Bruk

- Gå til nettsiden og klikk **«Eier? Logg inn»** nederst (eller gå til `/logg-inn`).
- Skriv e-posten din og klikk lenken du får på e-post.
- Søk etter et produkt på navn → klikk **Legg til**. Eller lim inn en produktlenke direkte.
- Fjern et ønske med ✕ på kortet.
