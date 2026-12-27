create extension if not exists pgcrypto;

create table public.categories (
  slug text primary key,
  name text not null unique,
  description text not null default '',
  created_at timestamptz not null default now(),
  constraint categories_slug_format check (slug ~ '^[a-z0-9-]+$')
);

insert into public.categories (slug, name, description) values
  ('love', 'Love', 'Tenderness, devotion, and everything left unsaid.'),
  ('heartbreak', 'Heartbreak', 'Leaving, longing, and what comes after.'),
  ('healing', 'Healing', 'Finding your way back to yourself.'),
  ('loneliness', 'Loneliness', 'Quiet hours and unseen feelings.'),
  ('dreams', 'Dreams', 'Futures and worlds carried in our minds.'),
  ('friendship', 'Friendship', 'The people who make every place feel like home.'),
  ('life', 'Life', 'Growing, changing, and being here.'),
  ('unspoken-words', 'Unspoken Words', 'Words that stay with us after silence.')
on conflict do nothing;

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null check (char_length(btrim(display_name)) between 1 and 80),
  bio text not null default '' check (char_length(bio) <= 500),
  avatar_url text,
  role text not null default 'member' check (role in ('member', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create view public.public_profiles as
select id, display_name, avatar_url, created_at
from public.profiles;

create table public.poems (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles (id) on delete cascade,
  author_name text not null check (char_length(btrim(author_name)) between 1 and 80),
  source text not null check (source in ('owner', 'community')),
  category_slug text not null references public.categories (slug) on delete restrict,
  title text not null check (char_length(btrim(title)) between 1 and 120),
  description text check (description is null or char_length(description) <= 300),
  content text not null check (char_length(btrim(content)) between 1 and 12000),
  cover_image_url text,
  status text not null default 'draft'
    check (status in ('draft', 'pending', 'published', 'rejected')),
  featured boolean not null default false,
  collection text,
  rejection_note text check (rejection_note is null or char_length(rejection_note) <= 1000),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint poem_featured_owner_only check (not featured or source = 'owner')
);

create table public.community_submissions (
  id uuid primary key default gen_random_uuid(),
  poem_id uuid not null unique references public.poems (id) on delete cascade,
  submitter_id uuid not null references public.profiles (id) on delete cascade,
  submitter_email text check (submitter_email is null or char_length(submitter_email) <= 320),
  consent_to_publish boolean not null check (consent_to_publish),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  moderator_id uuid references public.profiles (id) on delete set null,
  moderation_note text check (moderation_note is null or char_length(moderation_note) <= 1000),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create table public.likes (
  user_id uuid not null references public.profiles (id) on delete cascade,
  poem_id uuid not null references public.poems (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, poem_id)
);

create table public.bookmarks (
  user_id uuid not null references public.profiles (id) on delete cascade,
  poem_id uuid not null references public.poems (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, poem_id)
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  poem_id uuid not null references public.poems (id) on delete cascade,
  author_id uuid not null references public.profiles (id) on delete cascade,
  author_name text not null check (char_length(btrim(author_name)) between 1 and 80),
  body text not null check (char_length(btrim(body)) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index poems_public_feed_idx on public.poems (published_at desc) where status = 'published';
create index poems_author_status_idx on public.poems (author_id, status, created_at desc);
create index poems_category_feed_idx on public.poems (category_slug, published_at desc) where status = 'published';
create index community_submissions_moderation_idx on public.community_submissions (status, created_at);
create index likes_poem_idx on public.likes (poem_id);
create index bookmarks_user_idx on public.bookmarks (user_id);
create index comments_poem_created_idx on public.comments (poem_id, created_at);

create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

create trigger poems_set_updated_at
before update on public.poems
for each row execute function public.set_updated_at();

create function public.create_profile_for_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      nullif(btrim(new.raw_user_meta_data ->> 'display_name'), ''),
      split_part(coalesce(new.email, new.phone, 'writer'), '@', 1)
    )
  );
  return new;
end;
$$;

create trigger auth_user_profile_created
after insert on auth.users
for each row execute function public.create_profile_for_auth_user();

create function public.protect_poem_status()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if auth.uid() is not null and not public.is_admin() then
    if new.author_id is distinct from old.author_id
      or new.source is distinct from old.source
      or new.status = 'published'
      or new.featured is distinct from old.featured then
      raise exception 'Only administrators can change poem ownership, publication, or moderation fields.';
    end if;
  end if;
  return new;
end;
$$;

create function public.set_comment_author_name()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_display_name text;
begin
  if new.author_id is distinct from auth.uid() then
    raise exception 'Comments must be created for the signed-in user.';
  end if;
  select display_name into v_display_name
  from public.profiles
  where id = new.author_id;
  if v_display_name is null then
    raise exception 'A profile is required before commenting.';
  end if;
  new.author_name := v_display_name;
  new.body := btrim(new.body);
  return new;
end;
$$;

create trigger comments_set_author_name
before insert on public.comments
for each row execute function public.set_comment_author_name();

create trigger poems_protect_privileged_fields
before update on public.poems
for each row execute function public.protect_poem_status();

create function public.submit_community_poem(
  p_title text,
  p_description text,
  p_content text,
  p_author_name text,
  p_category_slug text,
  p_cover_image_url text,
  p_submitter_email text,
  p_consent_to_publish boolean
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_poem_id uuid;
begin
  if v_user_id is null then
    raise exception 'Sign in is required to submit a poem.';
  end if;
  if p_consent_to_publish is distinct from true then
    raise exception 'Publication consent is required.';
  end if;
  if char_length(btrim(coalesce(p_title, ''))) not between 1 and 120
    or char_length(btrim(coalesce(p_author_name, ''))) not between 1 and 80
    or char_length(btrim(coalesce(p_content, ''))) not between 1 and 12000
    or char_length(coalesce(p_description, '')) > 300 then
    raise exception 'The poem does not meet the content limits.';
  end if;

  insert into public.poems (
    author_id, author_name, source, category_slug, title, description,
    content, cover_image_url, status
  ) values (
    v_user_id, btrim(p_author_name), 'community', p_category_slug,
    btrim(p_title), nullif(btrim(coalesce(p_description, '')), ''),
    p_content, p_cover_image_url, 'pending'
  ) returning id into v_poem_id;

  insert into public.community_submissions (
    poem_id, submitter_id, submitter_email, consent_to_publish
  ) values (
    v_poem_id, v_user_id, nullif(btrim(coalesce(p_submitter_email, '')), ''), true
  );

  return v_poem_id;
end;
$$;

create function public.save_community_submission(
  p_poem_id uuid,
  p_title text,
  p_description text,
  p_content text,
  p_author_name text,
  p_category_slug text,
  p_cover_image_url text,
  p_submitter_email text,
  p_consent_to_publish boolean
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
begin
  if v_user_id is null or p_consent_to_publish is distinct from true then
    raise exception 'Sign in and publication consent are required.';
  end if;
  if char_length(btrim(coalesce(p_title, ''))) not between 1 and 120
    or char_length(btrim(coalesce(p_author_name, ''))) not between 1 and 80
    or char_length(btrim(coalesce(p_content, ''))) not between 1 and 12000
    or char_length(coalesce(p_description, '')) > 300 then
    raise exception 'The poem does not meet the content limits.';
  end if;

  update public.poems
  set title = btrim(p_title),
      description = nullif(btrim(coalesce(p_description, '')), ''),
      content = p_content,
      author_name = btrim(p_author_name),
      category_slug = p_category_slug,
      cover_image_url = p_cover_image_url,
      status = 'pending',
      rejection_note = null,
      published_at = null
  where id = p_poem_id
    and author_id = v_user_id
    and source = 'community'
    and status in ('draft', 'pending', 'rejected');

  if not found then
    raise exception 'Community poem not found or cannot be resubmitted.';
  end if;

  insert into public.community_submissions (
    poem_id, submitter_id, submitter_email, consent_to_publish, status,
    moderator_id, moderation_note, reviewed_at
  ) values (
    p_poem_id, v_user_id, nullif(btrim(coalesce(p_submitter_email, '')), ''), true,
    'pending', null, null, null
  )
  on conflict (poem_id) do update
  set submitter_email = excluded.submitter_email,
      consent_to_publish = true,
      status = 'pending',
      moderator_id = null,
      moderation_note = null,
      reviewed_at = null;
end;
$$;

create function public.moderate_community_submission(
  p_submission_id uuid,
  p_status text,
  p_note text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_poem_id uuid;
begin
  if not public.is_admin() then
    raise exception 'Administrator access is required.';
  end if;
  if p_status is null or p_status not in ('pending', 'approved', 'rejected') then
    raise exception 'Invalid moderation status.';
  end if;
  if char_length(coalesce(p_note, '')) > 1000 then
    raise exception 'Moderation note exceeds the allowed length.';
  end if;

  update public.community_submissions
  set status = p_status,
      moderator_id = auth.uid(),
      moderation_note = nullif(btrim(coalesce(p_note, '')), ''),
      reviewed_at = now()
  where id = p_submission_id
  returning poem_id into v_poem_id;

  if v_poem_id is null then
    raise exception 'Pending submission not found.';
  end if;

  update public.poems
  set status = case
        when p_status = 'approved' then 'published'
        when p_status = 'rejected' then 'rejected'
        else 'pending'
      end,
      published_at = case when p_status = 'approved' then now() else null end,
      rejection_note = case when p_status = 'rejected' then nullif(btrim(coalesce(p_note, '')), '') else null end
  where id = v_poem_id;
end;
$$;

revoke all on function public.submit_community_poem(text, text, text, text, text, text, text, boolean) from public;
grant execute on function public.submit_community_poem(text, text, text, text, text, text, text, boolean) to authenticated;
revoke all on function public.save_community_submission(uuid, text, text, text, text, text, text, text, boolean) from public;
grant execute on function public.save_community_submission(uuid, text, text, text, text, text, text, text, boolean) to authenticated;
revoke all on function public.moderate_community_submission(uuid, text, text) from public;
grant execute on function public.moderate_community_submission(uuid, text, text) to authenticated;

create view public.poem_stats as
select likes.poem_id, count(*)::bigint as like_count
from public.likes
join public.poems on public.poems.id = public.likes.poem_id
where public.poems.status = 'published'
group by public.likes.poem_id;

alter table public.categories enable row level security;
alter table public.profiles enable row level security;
alter table public.poems enable row level security;
alter table public.community_submissions enable row level security;
alter table public.likes enable row level security;
alter table public.bookmarks enable row level security;
alter table public.comments enable row level security;

create policy "Categories are readable by everyone"
on public.categories for select to anon, authenticated using (true);

create policy "Profiles are private to their owner and admins"
on public.profiles for select to authenticated
using (id = (select auth.uid()) or (select public.is_admin()));

create policy "Users update only their profile"
on public.profiles for update to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));
revoke update on public.profiles from authenticated;
grant update (display_name, bio, avatar_url) on public.profiles to authenticated;

create policy "Published poems and owned poems are readable"
on public.poems for select to anon, authenticated
using (
  status = 'published'
  or author_id = (select auth.uid())
  or (select public.is_admin())
);

create policy "Only admins publish editor poems; writers may save community drafts"
on public.poems for insert to authenticated
with check (
  author_id = (select auth.uid())
  and (
    ((select public.is_admin()) and source = 'owner' and status in ('draft', 'published'))
    or (not (select public.is_admin()) and source = 'community' and status = 'draft')
  )
);

create policy "Writers edit own drafts and admins manage all poems"
on public.poems for update to authenticated
using (author_id = (select auth.uid()) or (select public.is_admin()))
with check (
  (select public.is_admin())
  or (
    author_id = (select auth.uid())
    and source = 'community'
    and status in ('draft', 'pending', 'rejected')
  )
);

create policy "Owners and admins delete poems"
on public.poems for delete to authenticated
using (author_id = (select auth.uid()) or (select public.is_admin()));

create policy "Submitters and admins read submission history"
on public.community_submissions for select to authenticated
using (submitter_id = (select auth.uid()) or (select public.is_admin()));

create policy "Admins update submission records"
on public.community_submissions for update to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

create policy "Users read their own likes"
on public.likes for select to authenticated
using (user_id = (select auth.uid()));
create policy "Users like published poems"
on public.likes for insert to authenticated
with check (
  user_id = (select auth.uid())
  and exists (select 1 from public.poems where id = poem_id and status = 'published')
);
create policy "Users remove their own likes"
on public.likes for delete to authenticated
using (user_id = (select auth.uid()));

create policy "Users read their own bookmarks"
on public.bookmarks for select to authenticated
using (user_id = (select auth.uid()));
create policy "Users bookmark published poems"
on public.bookmarks for insert to authenticated
with check (
  user_id = (select auth.uid())
  and exists (select 1 from public.poems where id = poem_id and status = 'published')
);
create policy "Users remove their own bookmarks"
on public.bookmarks for delete to authenticated
using (user_id = (select auth.uid()));

create policy "Comments on published poems are public"
on public.comments for select to anon, authenticated
using (
  exists (select 1 from public.poems where id = poem_id and status = 'published')
);
create policy "Signed-in readers comment on published poems"
on public.comments for insert to authenticated
with check (
  author_id = (select auth.uid())
  and exists (select 1 from public.poems where id = poem_id and status = 'published')
);
create policy "Authors and admins delete comments"
on public.comments for delete to authenticated
using (author_id = (select auth.uid()) or (select public.is_admin()));

grant select on public.categories, public.poems, public.poem_stats to anon, authenticated;
grant select on public.public_profiles to anon, authenticated;
grant select, insert, update, delete on public.poems to authenticated;
grant select, update on public.profiles to authenticated;
grant select on public.community_submissions to authenticated;
grant select, delete on public.likes, public.bookmarks to authenticated;
grant insert on public.likes, public.bookmarks to authenticated;
grant select, insert, delete on public.comments to authenticated;
grant select on public.comments to anon;
grant select on public.poem_stats to anon;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('profile-avatars', 'profile-avatars', true, 2097152, array['image/jpeg', 'image/png', 'image/webp']),
  ('poem-covers', 'poem-covers', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "Public can view poem and profile images"
on storage.objects for select to anon, authenticated
using (bucket_id in ('profile-avatars', 'poem-covers'));

create policy "Users upload images into their own folder"
on storage.objects for insert to authenticated
with check (
  bucket_id in ('profile-avatars', 'poem-covers')
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "Users update their own images"
on storage.objects for update to authenticated
using (
  bucket_id in ('profile-avatars', 'poem-covers')
  and (storage.foldername(name))[1] = (select auth.uid())::text
)
with check (
  bucket_id in ('profile-avatars', 'poem-covers')
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "Users delete their own images"
on storage.objects for delete to authenticated
using (
  bucket_id in ('profile-avatars', 'poem-covers')
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

notify pgrst, 'reload schema';
