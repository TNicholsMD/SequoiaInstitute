-- Roles
create type public.app_role as enum ('admin');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users can read their own roles" on public.user_roles
  for select to authenticated using (auth.uid() = user_id);

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

-- The very first account created becomes the site admin
create or replace function public.assign_first_admin()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.user_roles where role = 'admin') then
    insert into public.user_roles (user_id, role) values (new.id, 'admin');
  end if;
  return new;
end;
$$;
create trigger on_auth_user_created_assign_first_admin
  after insert on auth.users for each row execute function public.assign_first_admin();

-- updated_at helper
create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end;
$$;

-- Articles
create table public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug) <= 120),
  title text not null check (length(title) between 1 and 200),
  excerpt text not null default '' check (length(excerpt) <= 500),
  body text not null default '',
  category text not null default 'Analysis' check (length(category) <= 60),
  author_name text not null default 'The Sequoia Institute' check (length(author_name) <= 120),
  cover_image_url text check (cover_image_url is null or length(cover_image_url) <= 1000),
  featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.articles to anon;
grant select, insert, update, delete on public.articles to authenticated;
grant all on public.articles to service_role;
alter table public.articles enable row level security;
create policy "Anyone can read published articles" on public.articles
  for select to anon, authenticated using (status = 'published');
create policy "Admins can read all articles" on public.articles
  for select to authenticated using (public.has_role(auth.uid(), 'admin'));
create policy "Admins can create articles" on public.articles
  for insert to authenticated with check (public.has_role(auth.uid(), 'admin'));
create policy "Admins can update articles" on public.articles
  for update to authenticated using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
create policy "Admins can delete articles" on public.articles
  for delete to authenticated using (public.has_role(auth.uid(), 'admin'));
create trigger articles_touch_updated_at before update on public.articles
  for each row execute function public.touch_updated_at();
create index articles_published_idx on public.articles (status, published_at desc);

-- Newsletter subscribers
create table public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (length(email) between 3 and 255 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  created_at timestamptz not null default now()
);
grant insert on public.subscribers to anon;
grant select, insert, delete on public.subscribers to authenticated;
grant all on public.subscribers to service_role;
alter table public.subscribers enable row level security;
create policy "Anyone can subscribe" on public.subscribers
  for insert to anon, authenticated with check (true);
create policy "Admins can read subscribers" on public.subscribers
  for select to authenticated using (public.has_role(auth.uid(), 'admin'));
create policy "Admins can remove subscribers" on public.subscribers
  for delete to authenticated using (public.has_role(auth.uid(), 'admin'));

-- Partner applications
create table public.partner_applications (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(name) between 1 and 120),
  partner_as text not null check (partner_as in ('individual', 'organization')),
  organization text check (organization is null or length(organization) <= 200),
  website text check (website is null or length(website) <= 300),
  about text not null check (length(about) between 1 and 3000),
  email text not null check (length(email) between 3 and 255 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text check (phone is null or length(phone) <= 40),
  preferred_contact text not null default 'email' check (preferred_contact in ('email', 'phone', 'text')),
  status text not null default 'new' check (status in ('new', 'contacted', 'archived')),
  created_at timestamptz not null default now()
);
grant insert on public.partner_applications to anon;
grant select, insert, update, delete on public.partner_applications to authenticated;
grant all on public.partner_applications to service_role;
alter table public.partner_applications enable row level security;
create policy "Anyone can apply to partner" on public.partner_applications
  for insert to anon, authenticated with check (status = 'new');
create policy "Admins can read applications" on public.partner_applications
  for select to authenticated using (public.has_role(auth.uid(), 'admin'));
create policy "Admins can update applications" on public.partner_applications
  for update to authenticated using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));
create policy "Admins can delete applications" on public.partner_applications
  for delete to authenticated using (public.has_role(auth.uid(), 'admin'));

-- Article image storage policies (bucket created separately)
create policy "Public can view article images" on storage.objects
  for select to anon, authenticated using (bucket_id = 'article-images');
create policy "Admins can upload article images" on storage.objects
  for insert to authenticated with check (bucket_id = 'article-images' and public.has_role(auth.uid(), 'admin'));
create policy "Admins can update article images" on storage.objects
  for update to authenticated using (bucket_id = 'article-images' and public.has_role(auth.uid(), 'admin'));
create policy "Admins can delete article images" on storage.objects
  for delete to authenticated using (bucket_id = 'article-images' and public.has_role(auth.uid(), 'admin'));

-- Sample articles
insert into public.articles (slug, title, excerpt, body, category, author_name, cover_image_url, featured, status, published_at) values
('why-facts-need-stewards', 'Why facts need stewards', 'Information does not keep itself true. Like an old-growth forest, the shared record of what happened needs people who tend it, protect it, and pass it on.', $b$Facts feel permanent. A vote was counted, a bridge was built, a study found what it found. But the *record* of those facts is fragile. It lives in archives that go offline, in articles that get quietly edited, in statistics that lose their footnotes as they travel.

## A shared root system

Sequoias survive for thousands of years in part because their shallow roots interlock. No single tree stands alone. Public knowledge works the same way: a claim holds up because it is connected to sources, methods, and people willing to check them.

When those connections break, a fact becomes an opinion with good posture.

## What stewardship looks like

- **Preserving sources** so that anyone can trace a claim back to where it started.
- **Explaining methods** in plain language, not just publishing conclusions.
- **Correcting openly** when we get something wrong, and showing what changed.

None of this is glamorous. All of it is necessary.

> The integrity of facts is not a partisan cause. It is the ground every argument has to stand on.

We started the Sequoia Institute because that ground needs tending. We hope you will help.$b$, 'Essay', 'The Sequoia Institute', '/images/article-stewards.jpg', true, 'published', now() - interval '2 days'),

('how-a-statistic-travels', 'How a statistic travels', 'We followed a single number from a government spreadsheet through press releases, headlines, and social posts. By the end, it meant something else entirely.', $b$Numbers are persuasive because they feel exact. That is exactly what makes them dangerous when they drift.

## Step one: the source

Every widely shared statistic starts somewhere specific: a table, a survey question, a defined population, a time period. Those details are the number's meaning.

## Step two: the summary

A press release rounds the figure and drops the time period. Still mostly accurate.

## Step three: the headline

A headline swaps "some respondents" for "Americans." The number is the same. The claim is not.

## Step four: the screenshot

By the time it reaches a social feed, the number has no link, no date, and a new caption. It is now evidence for an argument its source never made.

## What you can do

1. Ask **who measured it**, and how.
2. Ask **when**, and whether it has changed since.
3. Ask **who was counted**, and who was not.

A number without its context is a rumour with a decimal point.$b$, 'Investigation', 'Research Desk', '/images/article-statistic.jpg', false, 'published', now() - interval '6 days'),

('field-guide-manipulated-images', 'A field guide to spotting manipulated images', 'Generated and edited images are getting harder to catch by eye. Here is a calm, practical checklist anyone can use before sharing.', $b$You do not need special software to slow down a bad image. You need a habit.

## Look at the edges

Hands, text, jewellery, reflections and the boundaries between objects are where edits and generators still struggle. Zoom in before you trust.

## Look for the original

A reverse image search often finds an earlier, uncropped, or differently captioned version. The oldest copy usually tells the truest story.

## Check the context, not just the pixels

- Does the weather match the date claimed?
- Do signs and licence plates match the location?
- Did any reputable outlet with a reporter on the ground publish it?

## When in doubt, wait

Most false images do their damage in the first few hours. Waiting a day costs you almost nothing and denies them the speed they depend on.$b$, 'Guide', 'Media Literacy Team', '/images/article-images.jpg', false, 'published', now() - interval '11 days'),

('quiet-erosion-of-public-records', 'The quiet erosion of public records', 'Links rot, databases get retired, and pages change without notice. Losing the record rarely makes the news, but it changes what we can know.', $b$Studies of web citations have repeatedly found that a large share of links in court opinions, academic papers, and news stories no longer point to what they once did.

## Why it matters

When a source disappears, the claims that depended on it become impossible to check. That is a gift to anyone who would rather not be checked.

## What we are doing

The Sequoia Institute is building a small, careful practice of **archiving the sources behind the stories we cover**, so that our readers can always follow our work back to its roots.

## What institutions can do

- Publish data with stable, permanent addresses.
- Keep change logs on pages that inform public decisions.
- Treat retirement of a public dataset as a public decision, with notice.

Records are infrastructure. They deserve maintenance like any bridge.$b$, 'Analysis', 'Research Desk', '/images/article-records.jpg', false, 'published', now() - interval '18 days'),

('what-we-mean-by-non-partisan', 'What we mean by non-partisan', 'Non-partisan does not mean having no standards. It means applying the same standards to everyone, and showing our work so you can hold us to them.', $b$We are a non-partisan 501(c)(3) nonprofit. People reasonably ask what that means in practice.

## The same test for every claim

We ask the same questions of every claim we examine, regardless of who made it: What is the source? Can it be verified? What is missing?

## Showing our work

Every article links to its sources. When we make a judgement call, we say so, and we say why.

## Corrections in the open

If we get something wrong, we fix it at the top of the article and note what changed and when.

## Independence

We do not endorse candidates or parties, and we disclose our funding partners. You can read more about who supports us on our partners page.$b$, 'From the Institute', 'The Sequoia Institute', '/images/article-nonpartisan.jpg', false, 'published', now() - interval '25 days');
