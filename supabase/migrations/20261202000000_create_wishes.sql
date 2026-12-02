-- Ønskelisten
create table if not exists public.wishes (
  id          uuid primary key default gen_random_uuid(),
  title       text not null check (char_length(title) between 1 and 300),
  url         text not null check (url ~* '^https?://'),
  image_url   text check (image_url is null or image_url ~* '^https?://'),
  price       text,
  store       text,
  note        text,
  created_at  timestamptz not null default now()
);

create index if not exists wishes_created_at_idx on public.wishes (created_at desc);

-- Row Level Security: alle kan lese, ingen kan skrive via anon-nøkkelen.
-- Skriving skjer kun fra backend (Vercel-funksjoner) med service role-nøkkel,
-- etter at backend har verifisert at innlogget bruker er ADMIN_EMAIL.
alter table public.wishes enable row level security;

drop policy if exists "Alle kan lese ønsker" on public.wishes;
create policy "Alle kan lese ønsker"
  on public.wishes for select
  using (true);
