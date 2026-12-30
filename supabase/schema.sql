-- Tables
create table public.routes (
  id uuid primary key default gen_random_uuid(),
  from_area text not null,
  to_area text not null default 'Rosslyn',
  transport_type text not null,
  estimated_cost numeric(10,2),
  estimated_duration_min int,
  notes text,
  created_at timestamptz default CURRENT_TIMESTAMP
);

create table public.commute_reports (
  id uuid primary key default gen_random_uuid(),
  route_id uuid references public.routes(id) on delete cascade,
  crowding_level text check (crowding_level in ('low', 'medium', 'high')),
  delay_minutes int default 0,
  comment text,
  reported_at timestamptz default CURRENT_TIMESTAMP
);

create table public.carpool_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  from_area text not null,
  to_area text not null default 'Rosslyn',
  departure_time text not null,
  seats_available int,
  contact_whatsapp text,
  created_at timestamptz default CURRENT_TIMESTAMP
);

-- Indexes
create index routes_from_area_idx on public.routes using btree (from_area);
create index commute_reports_route_id_idx on public.commute_reports using btree (route_id);
create index carpool_posts_user_id_idx on public.carpool_posts using btree (user_id);

-- Enable RLS
alter table public.routes enable row level security;
alter table public.commute_reports enable row level security;
alter table public.carpool_posts enable row level security;

-- Grants
grant usage on schema public to anon, authenticated;

grant select on table public.routes to anon, authenticated;
grant select, insert, update, delete on table public.commute_reports to anon, authenticated;
grant select on table public.carpool_posts to anon, authenticated;
grant insert, update, delete on table public.carpool_posts to authenticated;

-- Policies
create policy "routes_public_read"
on public.routes for select
to anon, authenticated
using (true);

create policy "reports_public_read"
on public.commute_reports for select
to anon, authenticated
using (true);

create policy "reports_public_insert"
on public.commute_reports for insert
to anon, authenticated
with check (true);

create policy "carpool_public_read"
on public.carpool_posts for select
to anon, authenticated
using (true);

create policy "carpool_owner_insert"
on public.carpool_posts for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "carpool_owner_update"
on public.carpool_posts for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "carpool_owner_delete"
on public.carpool_posts for delete
to authenticated
using ((select auth.uid()) = user_id);

-- Seed data (routes)
insert into public.routes (from_area, to_area, transport_type, estimated_cost, estimated_duration_min, notes) values
('Mabopane', 'Rosslyn', 'taxi', 25, 45, 'Taxi from Mabopane Station to Rosslyn, change at Soshanguve if needed'),
('Mabopane', 'Rosslyn', 'bus', 20, 60, 'Bus via Soshanguve'),
('Soshanguve', 'Rosslyn', 'taxi', 20, 30, 'Direct taxi from Soshanguve to Rosslyn'),
('Soshanguve', 'Rosslyn', 'bus', 18, 45, 'Bus via Akasia'),
('Ga-Rankuwa', 'Rosslyn', 'taxi', 22, 35, 'Taxi from Ga-Rankuwa to Rosslyn'),
('Ga-Rankuwa', 'Rosslyn', 'train', 12, 40, 'Train to Rosslyn station, then walk or short taxi'),
('Mabopane', 'Rosslyn', 'train', 15, 55, 'Train from Mabopane station to Rosslyn, check schedule'),
('Soshanguve', 'Rosslyn', 'train', 12, 35, 'Train from Soshanguve station to Rosslyn');