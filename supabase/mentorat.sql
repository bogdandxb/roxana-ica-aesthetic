-- ─── MENTORAT PERSONALIZAT 1:1 — solicitări + statistici anonime ───────────────
-- Rulează în Supabase SQL Editor (proiect roxana-survey / btuhmjjxliyoaozaxqdi)

create table if not exists public.mentorat_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  nume text not null,
  telefon text not null,
  email text not null,
  localitate text not null,
  instagram text,
  etapa text not null,
  directii text[] not null default '{}',
  obiectiv text,

  sursa text,          -- utm_source sau site-ul de pe care a venit (ex. instagram.com), dacă există
  pagina text,         -- pagina pe care a fost trimis formularul

  gdpr_consent boolean not null default false,
  gdpr_consent_at timestamptz,

  status text not null default 'Nou',
  notite text
);

create index if not exists mentorat_leads_created_at_idx on public.mentorat_leads (created_at desc);

create table if not exists public.mentorat_tracking (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  event_type text not null check (event_type in ('page_view', 'form_open', 'whatsapp_click')),
  session_id text      -- identificator aleator per filă de browser, fără legătură cu persoana
);

create index if not exists mentorat_tracking_created_at_idx on public.mentorat_tracking (created_at desc);

-- RLS activat, fără politici publice: doar serverul site-ului (service_role) citește și scrie.
alter table public.mentorat_leads enable row level security;
alter table public.mentorat_tracking enable row level security;
