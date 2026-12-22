-- ─── SKIN INTELLIGENCE — solicitări din chestionarul /chestionar ───────────────
-- Rulează în Supabase SQL Editor (proiect roxana-survey / btuhmjjxliyoaozaxqdi)

create table if not exists public.skin_intelligence_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),   -- momentul în care și-a lăsat datele (începutul chestionarului)
  updated_at timestamptz not null default now(),
  token uuid not null default gen_random_uuid(),   -- cheie secretă: doar browserul care a pornit chestionarul îl poate completa

  nume text not null,
  telefon text not null,
  email text,
  sursa text,                                      -- instagram / facebook / tiktok / website

  gdpr_consent boolean not null default false,
  gdpr_consent_at timestamptz,

  completed_at timestamptz,                        -- gol = a început, dar nu a terminat chestionarul
  raspunsuri jsonb,                                -- [{ nr, intrebare, raspunsuri: [..] }]
  profil_principal text,
  profil_secundar text,
  profil_tertiar text,
  whatsapp_click_at timestamptz,

  status text not null default 'Nouă',
  notite text
);

create index if not exists skin_intelligence_leads_created_at_idx on public.skin_intelligence_leads (created_at desc);

-- RLS activat, fără politici publice: doar serverul site-ului (service_role) citește și scrie.
alter table public.skin_intelligence_leads enable row level security;
