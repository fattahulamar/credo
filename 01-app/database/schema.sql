-- =====================================================================
-- credo* MVP Database Schema & Row Level Security (Supabase PostgreSQL)
-- Jalankan seluruh script ini di SQL Editor Dashboard Supabase Anda.
-- Aman dijalankan ulang (idempotent).
-- =====================================================================

-- 1. Tabel PROFILES
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text not null,
  city text default '',
  website text default '',
  email text default '',
  bio text default '',
  avatar_url text default '',
  pro_title text default '',
  life_title text default '',
  xp integer not null default 0,
  level integer not null default 1,
  streak_count integer not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.profiles add column if not exists avatar_url text default '';
alter table public.profiles add column if not exists public_email text default '';
alter table public.profiles add column if not exists instagram_url text default '';
alter table public.profiles add column if not exists github_url text default '';
alter table public.profiles add column if not exists linkedin_url text default '';
alter table public.profiles alter column pro_title set default '';
alter table public.profiles alter column life_title set default '';

-- Privasi UU PDP: bersihkan email login lama dari tabel publik agar tidak terbaca lewat API publik.
-- Pengguna tetap dapat mengisi email kontak publik opsional (public_email) lewat menu Edit Profil.
update public.profiles set email = '' where coalesce(email, '') <> '';

-- 2. Tabel SHOWCASES (Karya & Postingan Beranda)
create table if not exists public.showcases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  category text not null,
  sub_category text default '',
  story text not null,
  cover_url text default '',
  video_url text default '',
  media_items jsonb default '[]'::jsonb,
  attached_showcase_id text default '',
  difficulty text not null default 'Normal',
  xp_earned integer not null default 40,
  project_url text default '',
  co_authors text[] default '{}',
  created_at timestamptz not null default now()
);

alter table public.showcases add column if not exists sub_category text default '';
alter table public.showcases add column if not exists cover_url text default '';
alter table public.showcases add column if not exists video_url text default '';
alter table public.showcases add column if not exists media_items jsonb default '[]'::jsonb;
alter table public.showcases add column if not exists attached_showcase_id text default '';
alter table public.showcases add column if not exists difficulty text not null default 'Normal';
alter table public.showcases add column if not exists xp_earned integer not null default 40;
alter table public.showcases add column if not exists project_url text default '';
alter table public.showcases add column if not exists co_authors text[] default '{}';
alter table public.showcases add column if not exists show_in_feed boolean not null default true;
alter table public.showcases add column if not exists show_in_showcase boolean not null default true;

-- 3. Tabel DAILY_LOGS (Dari AI Diary — dengan Kategori & Sub-Kategori otomatis AI)
create table if not exists public.daily_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  summary text not null,
  category text default '',
  sub_category text default '',
  tags text[] default '{}',
  xp_awarded integer not null default 15,
  created_at timestamptz not null default now()
);

alter table public.daily_logs add column if not exists category text default '';
alter table public.daily_logs add column if not exists sub_category text default '';

-- 4. Tabel MISSIONS (Get Help / Kolaborasi Komunitas)
create table if not exists public.missions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  project_title text not null,
  roles_needed text not null,
  context text not null,
  created_at timestamptz not null default now()
);

-- 5. Tabel CERTIFICATES
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  issuer text not null,
  category text default '',
  sub_category text default '',
  issue_date text default '',
  credential_id text default '',
  image_url text default '',
  created_at timestamptz not null default now()
);

alter table public.certificates add column if not exists category text default '';
alter table public.certificates add column if not exists sub_category text default '';

-- 6. Tabel FOLLOWS (Following / Followers)
create table if not exists public.follows (
  follower_id uuid not null references public.profiles(id) on delete cascade,
  following_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, following_id),
  check (follower_id <> following_id)
);

-- 7. Tabel PROFILE_LIKES (Like Profil User Lain)
create table if not exists public.profile_likes (
  liker_id uuid not null references public.profiles(id) on delete cascade,
  target_user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (liker_id, target_user_id),
  check (liker_id <> target_user_id)
);

-- 8. Tabel REPOSTS (Repost Postingan Beranda)
create table if not exists public.reposts (
  user_id uuid not null references public.profiles(id) on delete cascade,
  showcase_id uuid not null references public.showcases(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, showcase_id)
);

-- 9. Tabel POST_LIKES (Like Postingan Beranda Persisten)
create table if not exists public.post_likes (
  user_id uuid not null references public.profiles(id) on delete cascade,
  showcase_id uuid not null references public.showcases(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, showcase_id)
);

-- 10. Tabel POST_COMMENTS (Komentar & Balasan Postingan Persisten)
create table if not exists public.post_comments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  showcase_id uuid not null references public.showcases(id) on delete cascade,
  parent_id uuid references public.post_comments(id) on delete cascade,
  content text not null,
  created_at timestamptz not null default now()
);

alter table public.post_comments add column if not exists parent_id uuid references public.post_comments(id) on delete cascade;

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'post_comments_content_len_chk'
  ) then
    alter table public.post_comments
      add constraint post_comments_content_len_chk
      check (char_length(trim(content)) between 1 and 500) not valid;
  end if;
end $$;

-- 10b. Tabel COMMENT_LIKES (Like Komentar Persisten)
create table if not exists public.comment_likes (
  comment_id uuid not null references public.post_comments(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (comment_id, user_id)
);

-- 11. Tabel REPORTS (Laporan Konten)
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  target_type text not null,
  target_id text not null,
  reason text not null,
  created_at timestamptz not null default now()
);

-- 12. Tabel PAGE_VIEWS (Analitik Kunjungan Ringan & Ramah Privasi)
create table if not exists public.page_views (
  id uuid primary key default gen_random_uuid(),
  page_tab text not null,
  path text default '/',
  referrer text default '',
  session_id text default '',
  created_at timestamptz not null default now()
);

-- 13. Tabel NOTIFICATIONS (Notifikasi Interaksi & Title Terbuka)
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  actor_id uuid references public.profiles(id) on delete set null,
  type text not null,
  title text not null,
  body text default '',
  ref_id text default '',
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_notifications_user_id on public.notifications(user_id, created_at desc);

-- Indeks performa
create index if not exists idx_showcases_created_at on public.showcases(created_at desc);
create index if not exists idx_showcases_user_id on public.showcases(user_id);
create index if not exists idx_daily_logs_user_id on public.daily_logs(user_id, created_at desc);
create index if not exists idx_missions_created_at on public.missions(created_at desc);
create index if not exists idx_certificates_user_id on public.certificates(user_id);
create index if not exists idx_follows_following_id on public.follows(following_id);
create index if not exists idx_profile_likes_target on public.profile_likes(target_user_id);
create index if not exists idx_reposts_showcase on public.reposts(showcase_id);
create index if not exists idx_post_likes_showcase on public.post_likes(showcase_id);
create index if not exists idx_post_comments_showcase on public.post_comments(showcase_id, created_at asc);
create index if not exists idx_post_comments_parent on public.post_comments(parent_id, created_at asc);
create index if not exists idx_comment_likes_comment on public.comment_likes(comment_id);

-- =====================================================================
-- ROW LEVEL SECURITY (RLS)
-- =====================================================================
alter table public.profiles enable row level security;
alter table public.showcases enable row level security;
alter table public.daily_logs enable row level security;
alter table public.missions enable row level security;
alter table public.certificates enable row level security;
alter table public.follows enable row level security;
alter table public.profile_likes enable row level security;
alter table public.reposts enable row level security;
alter table public.post_likes enable row level security;
alter table public.post_comments enable row level security;
alter table public.comment_likes enable row level security;
alter table public.reports enable row level security;
alter table public.page_views enable row level security;
alter table public.notifications enable row level security;

-- PROFILES
drop policy if exists "Profil dapat dilihat publik" on public.profiles;
create policy "Profil dapat dilihat publik" on public.profiles for select using (true);
drop policy if exists "User dapat membuat profilnya sendiri" on public.profiles;
create policy "User dapat membuat profilnya sendiri" on public.profiles for insert to authenticated with check (auth.uid() = id);
drop policy if exists "User dapat mengubah profilnya sendiri" on public.profiles;
create policy "User dapat mengubah profilnya sendiri" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
drop policy if exists "User dapat menghapus profilnya sendiri" on public.profiles;
create policy "User dapat menghapus profilnya sendiri" on public.profiles for delete to authenticated using (auth.uid() = id);

-- SHOWCASES
drop policy if exists "Showcases dapat dilihat publik" on public.showcases;
create policy "Showcases dapat dilihat publik" on public.showcases for select using (true);
drop policy if exists "User login dapat menambah showcase sendiri" on public.showcases;
create policy "User login dapat menambah showcase sendiri" on public.showcases for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "User login dapat mengubah showcase sendiri" on public.showcases;
create policy "User login dapat mengubah showcase sendiri" on public.showcases for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "User login dapat menghapus showcase sendiri" on public.showcases;
create policy "User login dapat menghapus showcase sendiri" on public.showcases for delete to authenticated using (auth.uid() = user_id);

-- DAILY_LOGS
drop policy if exists "Daily logs dapat dilihat publik" on public.daily_logs;
create policy "Daily logs dapat dilihat publik" on public.daily_logs for select using (true);
drop policy if exists "User login dapat menambah daily log sendiri" on public.daily_logs;
create policy "User login dapat menambah daily log sendiri" on public.daily_logs for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "User login dapat menghapus daily log sendiri" on public.daily_logs;
create policy "User login dapat menghapus daily log sendiri" on public.daily_logs for delete to authenticated using (auth.uid() = user_id);

-- MISSIONS
drop policy if exists "Missions dapat dilihat publik" on public.missions;
create policy "Missions dapat dilihat publik" on public.missions for select using (true);
drop policy if exists "User login dapat mempublikasikan misi" on public.missions;
create policy "User login dapat mempublikasikan misi" on public.missions for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "User login dapat mengubah misi sendiri" on public.missions;
create policy "User login dapat mengubah misi sendiri" on public.missions for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "User login dapat menghapus misi sendiri" on public.missions;
create policy "User login dapat menghapus misi sendiri" on public.missions for delete to authenticated using (auth.uid() = user_id);

-- CERTIFICATES
drop policy if exists "Certificates dapat dilihat publik" on public.certificates;
create policy "Certificates dapat dilihat publik" on public.certificates for select using (true);
drop policy if exists "User login dapat menambah sertifikat sendiri" on public.certificates;
create policy "User login dapat menambah sertifikat sendiri" on public.certificates for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "User login dapat menghapus sertifikat sendiri" on public.certificates;
create policy "User login dapat menghapus sertifikat sendiri" on public.certificates for delete to authenticated using (auth.uid() = user_id);

-- FOLLOWS
drop policy if exists "Follows dapat dilihat publik" on public.follows;
create policy "Follows dapat dilihat publik" on public.follows for select using (true);
drop policy if exists "User login dapat follow" on public.follows;
create policy "User login dapat follow" on public.follows for insert to authenticated with check (auth.uid() = follower_id);
drop policy if exists "User login dapat unfollow" on public.follows;
create policy "User login dapat unfollow" on public.follows for delete to authenticated using (auth.uid() = follower_id);

-- PROFILE LIKES
drop policy if exists "Profile likes dapat dilihat publik" on public.profile_likes;
create policy "Profile likes dapat dilihat publik" on public.profile_likes for select using (true);
drop policy if exists "User login dapat like profil" on public.profile_likes;
create policy "User login dapat like profil" on public.profile_likes for insert to authenticated with check (auth.uid() = liker_id);
drop policy if exists "User login dapat unlike profil" on public.profile_likes;
create policy "User login dapat unlike profil" on public.profile_likes for delete to authenticated using (auth.uid() = liker_id);

-- REPOSTS
drop policy if exists "Reposts dapat dilihat publik" on public.reposts;
create policy "Reposts dapat dilihat publik" on public.reposts for select using (true);
drop policy if exists "User login dapat repost" on public.reposts;
create policy "User login dapat repost" on public.reposts for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "User login dapat batal repost" on public.reposts;
create policy "User login dapat batal repost" on public.reposts for delete to authenticated using (auth.uid() = user_id);

-- POST LIKES
drop policy if exists "Post likes dapat dilihat publik" on public.post_likes;
create policy "Post likes dapat dilihat publik" on public.post_likes for select using (true);
drop policy if exists "User login dapat like postingan" on public.post_likes;
create policy "User login dapat like postingan" on public.post_likes for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "User login dapat unlike postingan" on public.post_likes;
create policy "User login dapat unlike postingan" on public.post_likes for delete to authenticated using (auth.uid() = user_id);

-- POST COMMENTS
drop policy if exists "Post comments dapat dilihat publik" on public.post_comments;
create policy "Post comments dapat dilihat publik" on public.post_comments for select using (true);
drop policy if exists "User login dapat berkomentar" on public.post_comments;
create policy "User login dapat berkomentar" on public.post_comments for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "User login dapat menghapus komentar sendiri" on public.post_comments;
create policy "User login dapat menghapus komentar sendiri" on public.post_comments for delete to authenticated using (auth.uid() = user_id);

-- COMMENT LIKES
drop policy if exists "Comment likes dapat dilihat publik" on public.comment_likes;
create policy "Comment likes dapat dilihat publik" on public.comment_likes for select using (true);
drop policy if exists "User login dapat like komentar" on public.comment_likes;
create policy "User login dapat like komentar" on public.comment_likes for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "User login dapat unlike komentar" on public.comment_likes;
create policy "User login dapat unlike komentar" on public.comment_likes for delete to authenticated using (auth.uid() = user_id);

-- REPORTS
drop policy if exists "User login dapat melapor konten" on public.reports;
create policy "User login dapat melapor konten" on public.reports for insert to authenticated with check (auth.uid() = reporter_id);
drop policy if exists "Pelapor dapat melihat laporannya sendiri" on public.reports;
create policy "Pelapor dapat melihat laporannya sendiri" on public.reports for select to authenticated using (auth.uid() = reporter_id);

-- PAGE_VIEWS (Analitik Anonim)
drop policy if exists "Siapa saja dapat mencatat kunjungan halaman" on public.page_views;
create policy "Siapa saja dapat mencatat kunjungan halaman" on public.page_views for insert to anon, authenticated with check (true);
drop policy if exists "Statistik kunjungan agregat dapat dibaca" on public.page_views;
create policy "Statistik kunjungan agregat dapat dibaca" on public.page_views for select using (true);

-- NOTIFICATIONS
drop policy if exists "User dapat melihat notifikasinya sendiri" on public.notifications;
create policy "User dapat melihat notifikasinya sendiri" on public.notifications for select to authenticated using (auth.uid() = user_id);
drop policy if exists "User login dapat mengirim notifikasi" on public.notifications;
create policy "User login dapat mengirim notifikasi" on public.notifications for insert to authenticated with check (auth.uid() = actor_id or auth.uid() = user_id);
drop policy if exists "User dapat menandai notifikasi miliknya sudah dibaca" on public.notifications;
create policy "User dapat menandai notifikasi miliknya sudah dibaca" on public.notifications for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "User dapat menghapus notifikasi miliknya" on public.notifications;
create policy "User dapat menghapus notifikasi miliknya" on public.notifications for delete to authenticated using (auth.uid() = user_id);

-- 14. Tabel GUILDS & GUILD_MEMBERS (Komunitas Dinamis)
create table if not exists public.guilds (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid references public.profiles(id) on delete set null,
  name text not null,
  category text not null,
  activity text not null default '',
  members_base integer not null default 1,
  created_at timestamptz not null default now()
);

create table if not exists public.guild_members (
  guild_id uuid not null references public.guilds(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (guild_id, user_id)
);

-- 15. Tabel COMPETITIONS & COMPETITION_ENTRIES (Lomba Dinamis)
create table if not exists public.competitions (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid references public.profiles(id) on delete set null,
  title text not null,
  organizer text not null,
  countdown text not null default '14 hari lagi',
  reward_title_name text not null default 'Impact Maker',
  reward_title_rarity text not null default 'legend',
  xp_bonus integer not null default 150,
  description text not null default '',
  criteria text[] default '{}',
  featured boolean not null default false,
  participants_base integer not null default 1,
  created_at timestamptz not null default now()
);

create table if not exists public.competition_entries (
  competition_id uuid not null references public.competitions(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (competition_id, user_id)
);

alter table public.guilds enable row level security;
alter table public.guild_members enable row level security;
alter table public.competitions enable row level security;
alter table public.competition_entries enable row level security;

drop policy if exists "Guilds dapat dilihat publik" on public.guilds;
create policy "Guilds dapat dilihat publik" on public.guilds for select using (true);
drop policy if exists "User login dapat membuat guild" on public.guilds;
create policy "User login dapat membuat guild" on public.guilds for insert to authenticated with check (auth.uid() = creator_id);

drop policy if exists "Guild members dapat dilihat publik" on public.guild_members;
create policy "Guild members dapat dilihat publik" on public.guild_members for select using (true);
drop policy if exists "User login dapat gabung guild" on public.guild_members;
create policy "User login dapat gabung guild" on public.guild_members for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "User login dapat keluar guild" on public.guild_members;
create policy "User login dapat keluar guild" on public.guild_members for delete to authenticated using (auth.uid() = user_id);

drop policy if exists "Competitions dapat dilihat publik" on public.competitions;
create policy "Competitions dapat dilihat publik" on public.competitions for select using (true);
drop policy if exists "User login dapat membuat lomba" on public.competitions;
create policy "User login dapat membuat lomba" on public.competitions for insert to authenticated with check (auth.uid() = creator_id);

drop policy if exists "Competition entries dapat dilihat publik" on public.competition_entries;
create policy "Competition entries dapat dilihat publik" on public.competition_entries for select using (true);
drop policy if exists "User login dapat ikut lomba" on public.competition_entries;
create policy "User login dapat ikut lomba" on public.competition_entries for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "User login dapat batal ikut lomba" on public.competition_entries;
create policy "User login dapat batal ikut lomba" on public.competition_entries for delete to authenticated using (auth.uid() = user_id);

-- 16. SUPABASE STORAGE BUCKET (Media Resolusi Tinggi: Cover, Foto, Video, Avatar, Sertifikat)
insert into storage.buckets (id, name, public)
values ('credo-media', 'credo-media', true)
on conflict (id) do nothing;

drop policy if exists "Media credo dapat dibaca publik" on storage.objects;
create policy "Media credo dapat dibaca publik"
  on storage.objects for select
  using (bucket_id = 'credo-media');

drop policy if exists "User login dapat upload media credo" on storage.objects;
create policy "User login dapat upload media credo"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'credo-media');

drop policy if exists "User login dapat hapus media miliknya" on storage.objects;
create policy "User login dapat hapus media miliknya"
  on storage.objects for delete to authenticated
  using (bucket_id = 'credo-media' and auth.uid()::text = (storage.foldername(name))[1]);

-- =====================================================================
-- TRIGGER OTOMATIS: Buat baris di public.profiles saat user baru daftar
-- Mendukung Email/Password, Google OAuth, dan GitHub OAuth.
-- =====================================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  base_username text;
  final_username text;
  display text;
  avatar text;
begin
  display := coalesce(
    nullif(trim(new.raw_user_meta_data->>'display_name'), ''),
    nullif(trim(new.raw_user_meta_data->>'full_name'), ''),
    nullif(trim(new.raw_user_meta_data->>'name'), ''),
    nullif(trim(new.raw_user_meta_data->>'user_name'), ''),
    split_part(coalesce(new.email, 'user'), '@', 1)
  );
  base_username := regexp_replace(
    lower(coalesce(
      nullif(trim(new.raw_user_meta_data->>'username'), ''),
      nullif(trim(new.raw_user_meta_data->>'user_name'), ''),
      nullif(trim(new.raw_user_meta_data->>'preferred_username'), ''),
      split_part(coalesce(new.email, 'user'), '@', 1)
    )),
    '[^a-z0-9._]', '', 'g'
  );
  if length(base_username) < 3 then
    base_username := 'credo_' || substr(new.id::text, 1, 6);
  end if;
  final_username := base_username;
  if exists (select 1 from public.profiles where username = final_username) then
    final_username := base_username || '_' || substr(new.id::text, 1, 4);
  end if;
  avatar := coalesce(
    nullif(trim(new.raw_user_meta_data->>'avatar_url'), ''),
    nullif(trim(new.raw_user_meta_data->>'picture'), ''),
    ''
  );

  insert into public.profiles (id, username, display_name, email, public_email, avatar_url, pro_title, life_title)
  values (new.id, final_username, display, '', '', avatar, '', '')
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- =====================================================================
-- RPC: Hapus Akun Permanen oleh Pengguna Sendiri (delete_my_account)
-- Menghapus baris di auth.users; seluruh data profil, karya, log,
-- sertifikat, komentar, dan like ikut terhapus via ON DELETE CASCADE.
-- =====================================================================
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'Not authenticated';
  end if;
  delete from auth.users where id = uid;
end;
$$;

revoke all on function public.delete_my_account() from public;
grant execute on function public.delete_my_account() to authenticated;


-- =====================================================================
-- MODERASI ADMIN (admin@credo.web.id)
-- Untuk mengaktifkan fitur Admin Panel, Blokir User, Peringatan Resmi,
-- dan Audit Log, jalankan pula berkas: database/admin_moderation.sql
-- =====================================================================
