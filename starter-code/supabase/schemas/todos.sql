create table todos (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  completed boolean default false,
  created_at timestamp with time zone default now()
);
