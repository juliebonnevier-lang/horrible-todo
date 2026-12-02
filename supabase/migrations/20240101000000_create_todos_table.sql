-- Create todos table
create table if not exists todos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  completed boolean default false,
  created_at timestamp with time zone default now()
);