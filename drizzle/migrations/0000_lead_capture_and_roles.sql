create type public.app_role as enum ('admin','client');
create type public.lead_status as enum ('new','contacted','responded','consultation_booked','proposal_sent','active_client','completed','closed');

create table public.user_roles (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade not null, role app_role not null, unique(user_id, role));
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "own roles" on public.user_roles for select to authenticated using (user_id = auth.uid());

create or replace function public.has_role(_user_id uuid, _role app_role) returns boolean language sql stable security definer set search_path = public as $$ select exists (select 1 from public.user_roles where user_id=_user_id and role=_role) $$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create table public.audit_requests (
 id uuid primary key default gen_random_uuid(),
 website_url text not null check (char_length(website_url) <= 500),
 business_name text not null check (char_length(business_name) <= 200),
 industry text check (char_length(industry) <= 200),
 platform text check (char_length(platform) <= 100),
 challenges text[] not null default '{}',
 other_challenge text check (char_length(other_challenge) <= 1000),
 full_name text not null check (char_length(full_name) <= 200),
 email text not null check (char_length(email) <= 255),
 phone text check (char_length(phone) <= 50),
 additional_info text check (char_length(additional_info) <= 3000),
 status lead_status not null default 'new',
 user_id uuid,
 created_at timestamptz not null default now());
grant insert on public.audit_requests to anon;
grant select, insert, update, delete on public.audit_requests to authenticated;
grant all on public.audit_requests to service_role;
alter table public.audit_requests enable row level security;
create policy "anyone submits" on public.audit_requests for insert to anon, authenticated with check (status = 'new');
create policy "admins read" on public.audit_requests for select to authenticated using (public.has_role(auth.uid(),'admin') or user_id = auth.uid());
create policy "admins update" on public.audit_requests for update to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "admins delete" on public.audit_requests for delete to authenticated using (public.has_role(auth.uid(),'admin'));

create table public.contact_submissions (
 id uuid primary key default gen_random_uuid(),
 name text not null check (char_length(name) <= 200),
 email text not null check (char_length(email) <= 255),
 website_url text check (char_length(website_url) <= 500),
 company text check (char_length(company) <= 200),
 service text check (char_length(service) <= 200),
 budget text check (char_length(budget) <= 100),
 message text not null check (char_length(message) <= 5000),
 status lead_status not null default 'new',
 created_at timestamptz not null default now());
grant insert on public.contact_submissions to anon;
grant select, insert, update, delete on public.contact_submissions to authenticated;
grant all on public.contact_submissions to service_role;
alter table public.contact_submissions enable row level security;
create policy "anyone submits" on public.contact_submissions for insert to anon, authenticated with check (status = 'new');
create policy "admins read" on public.contact_submissions for select to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "admins update" on public.contact_submissions for update to authenticated using (public.has_role(auth.uid(),'admin'));

create table public.newsletter_subscribers (
 id uuid primary key default gen_random_uuid(),
 email text not null unique check (char_length(email) <= 255),
 created_at timestamptz not null default now());
grant insert on public.newsletter_subscribers to anon;
grant select, insert, delete on public.newsletter_subscribers to authenticated;
grant all on public.newsletter_subscribers to service_role;
alter table public.newsletter_subscribers enable row level security;
create policy "anyone subscribes" on public.newsletter_subscribers for insert to anon, authenticated with check (true);
create policy "admins read" on public.newsletter_subscribers for select to authenticated using (public.has_role(auth.uid(),'admin'));