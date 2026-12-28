-- =====================================================================
-- credo* Admin Moderation & Enforcement Migration (admin@credo.web.id)
-- Jalankan script ini di Supabase Dashboard -> SQL Editor (idempotent).
-- =====================================================================

-- 1. Fungsi helper verifikasi Admin langsung ke auth.users (anti-spoof)
create or replace function public.is_credo_admin()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1
    from auth.users u
    where u.id = auth.uid()
      and lower(coalesce(u.email, '')) = 'admin@credo.web.id'
      and u.email_confirmed_at is not null
  );
$$;

-- 2. Kolom moderasi pada public.profiles (blokir & jumlah peringatan)
alter table public.profiles add column if not exists is_banned boolean not null default false;
alter table public.profiles add column if not exists banned_reason text not null default '';
alter table public.profiles add column if not exists banned_at timestamptz;
alter table public.profiles add column if not exists warning_count integer not null default 0;

-- Helper cek apakah user saat ini sedang diblokir
create or replace function public.is_current_user_banned()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (select p.is_banned from public.profiles p where p.id = auth.uid()),
    false
  );
$$;

-- Trigger: cegah user biasa mengubah kolom moderasi miliknya sendiri
create or replace function public.protect_profile_moderation_fields()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_credo_admin() then
    new.is_banned := old.is_banned;
    new.banned_reason := old.banned_reason;
    new.banned_at := old.banned_at;
    new.warning_count := old.warning_count;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_protect_profile_moderation on public.profiles;
create trigger trg_protect_profile_moderation
  before update on public.profiles
  for each row
  execute function public.protect_profile_moderation_fields();

-- 3. Kolom status & catatan admin pada public.reports
alter table public.reports add column if not exists status text not null default 'open';
alter table public.reports add column if not exists admin_note text not null default '';
alter table public.reports add column if not exists resolved_at timestamptz;
alter table public.reports add column if not exists resolved_by uuid references public.profiles(id) on delete set null;

create index if not exists idx_reports_status_created on public.reports(status, created_at desc);

-- 4. Tabel USER_WARNINGS (Peringatan Resmi dari Admin)
create table if not exists public.user_warnings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  admin_id uuid references public.profiles(id) on delete set null,
  severity text not null default 'warning', -- 'info' | 'warning' | 'final'
  reason text not null,
  related_post_id text default '',
  acknowledged_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_user_warnings_user on public.user_warnings(user_id, created_at desc);
alter table public.user_warnings enable row level security;

-- Trigger: user biasa hanya boleh mengisi acknowledged_at (tidak boleh ubah isi peringatan)
create or replace function public.protect_user_warning_fields()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_credo_admin() then
    new.user_id := old.user_id;
    new.admin_id := old.admin_id;
    new.severity := old.severity;
    new.reason := old.reason;
    new.related_post_id := old.related_post_id;
    new.created_at := old.created_at;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_protect_user_warnings on public.user_warnings;
create trigger trg_protect_user_warnings
  before update on public.user_warnings
  for each row
  execute function public.protect_user_warning_fields();

-- 5. Tabel ADMIN_AUDIT_LOGS (Riwayat Semua Tindakan Moderasi)
create table if not exists public.admin_audit_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references public.profiles(id) on delete set null,
  action text not null, -- 'delete_post' | 'delete_comment' | 'warn_user' | 'ban_user' | 'unban_user' | 'resolve_report' | 'dismiss_report'
  target_user_id uuid references public.profiles(id) on delete set null,
  target_type text default '',
  target_id text default '',
  reason text default '',
  meta jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_admin_audit_created on public.admin_audit_logs(created_at desc);
alter table public.admin_audit_logs enable row level security;

-- =====================================================================
-- RLS POLICIES UNTUK ADMIN & PEMBLOKIRAN USER (ENFORCED AT DATABASE LEVEL)
-- =====================================================================

-- PROFILES: Admin boleh update profil user lain (untuk blokir/buka blokir/warning_count)
drop policy if exists "Admin dapat memoderasi profil user" on public.profiles;
create policy "Admin dapat memoderasi profil user"
  on public.profiles for update to authenticated
  using (public.is_credo_admin())
  with check (public.is_credo_admin());

-- SHOWCASES: User terblokir tidak bisa posting; Admin bisa hapus/edit postingan siapa saja
drop policy if exists "User login dapat menambah showcase sendiri" on public.showcases;
create policy "User login dapat menambah showcase sendiri"
  on public.showcases for insert to authenticated
  with check (auth.uid() = user_id and not public.is_current_user_banned());

drop policy if exists "User login dapat mengubah showcase sendiri" on public.showcases;
create policy "User login dapat mengubah showcase sendiri"
  on public.showcases for update to authenticated
  using ((auth.uid() = user_id and not public.is_current_user_banned()) or public.is_credo_admin())
  with check ((auth.uid() = user_id and not public.is_current_user_banned()) or public.is_credo_admin());

drop policy if exists "User login dapat menghapus showcase sendiri" on public.showcases;
create policy "User login dapat menghapus showcase sendiri"
  on public.showcases for delete to authenticated
  using (auth.uid() = user_id or public.is_credo_admin());

-- POST_COMMENTS: User terblokir tidak bisa komentar; Admin bisa hapus komentar siapa saja
drop policy if exists "User login dapat berkomentar" on public.post_comments;
create policy "User login dapat berkomentar"
  on public.post_comments for insert to authenticated
  with check (auth.uid() = user_id and not public.is_current_user_banned());

drop policy if exists "User login dapat menghapus komentar sendiri" on public.post_comments;
create policy "User login dapat menghapus komentar sendiri"
  on public.post_comments for delete to authenticated
  using (auth.uid() = user_id or public.is_credo_admin());

-- DAILY_LOGS: User terblokir tidak bisa tambah log; Admin bisa hapus jika perlu
drop policy if exists "User login dapat menambah daily log sendiri" on public.daily_logs;
create policy "User login dapat menambah daily log sendiri"
  on public.daily_logs for insert to authenticated
  with check (auth.uid() = user_id and not public.is_current_user_banned());

drop policy if exists "User login dapat menghapus daily log sendiri" on public.daily_logs;
create policy "User login dapat menghapus daily log sendiri"
  on public.daily_logs for delete to authenticated
  using (auth.uid() = user_id or public.is_credo_admin());

-- MISSIONS: User terblokir tidak bisa buat misi; Admin bisa hapus misi siapa saja
drop policy if exists "User login dapat mempublikasikan misi" on public.missions;
create policy "User login dapat mempublikasikan misi"
  on public.missions for insert to authenticated
  with check (auth.uid() = user_id and not public.is_current_user_banned());

drop policy if exists "User login dapat menghapus misi sendiri" on public.missions;
create policy "User login dapat menghapus misi sendiri"
  on public.missions for delete to authenticated
  using (auth.uid() = user_id or public.is_credo_admin());

-- CERTIFICATES: Admin bisa hapus sertifikat jika melanggar
drop policy if exists "User login dapat menghapus sertifikat sendiri" on public.certificates;
create policy "User login dapat menghapus sertifikat sendiri"
  on public.certificates for delete to authenticated
  using (auth.uid() = user_id or public.is_credo_admin());

-- INTERAKSI SOSIAL: User terblokir tidak bisa like/repost/follow/lapor
drop policy if exists "User login dapat like postingan" on public.post_likes;
create policy "User login dapat like postingan"
  on public.post_likes for insert to authenticated
  with check (auth.uid() = user_id and not public.is_current_user_banned());

drop policy if exists "User login dapat repost" on public.reposts;
create policy "User login dapat repost"
  on public.reposts for insert to authenticated
  with check (auth.uid() = user_id and not public.is_current_user_banned());

drop policy if exists "User login dapat follow" on public.follows;
create policy "User login dapat follow"
  on public.follows for insert to authenticated
  with check (auth.uid() = follower_id and not public.is_current_user_banned());

drop policy if exists "User login dapat like komentar" on public.comment_likes;
create policy "User login dapat like komentar"
  on public.comment_likes for insert to authenticated
  with check (auth.uid() = user_id and not public.is_current_user_banned());

-- REPORTS: Admin dapat membaca, menyelesaikan, atau menghapus semua laporan
drop policy if exists "User login dapat melapor konten" on public.reports;
create policy "User login dapat melapor konten"
  on public.reports for insert to authenticated
  with check (auth.uid() = reporter_id and not public.is_current_user_banned());

drop policy if exists "Pelapor dapat melihat laporannya sendiri" on public.reports;
create policy "Pelapor dapat melihat laporannya sendiri"
  on public.reports for select to authenticated
  using (auth.uid() = reporter_id or public.is_credo_admin());

drop policy if exists "Admin dapat memperbarui status laporan" on public.reports;
create policy "Admin dapat memperbarui status laporan"
  on public.reports for update to authenticated
  using (public.is_credo_admin())
  with check (public.is_credo_admin());

drop policy if exists "Admin dapat menghapus laporan" on public.reports;
create policy "Admin dapat menghapus laporan"
  on public.reports for delete to authenticated
  using (public.is_credo_admin());

-- NOTIFICATIONS: Admin dapat mengirim notifikasi peringatan/moderasi ke siapa saja
drop policy if exists "User login dapat mengirim notifikasi" on public.notifications;
create policy "User login dapat mengirim notifikasi"
  on public.notifications for insert to authenticated
  with check (
    (auth.uid() = actor_id and not public.is_current_user_banned())
    or auth.uid() = user_id
    or public.is_credo_admin()
  );

-- USER_WARNINGS
drop policy if exists "User melihat peringatannya sendiri atau admin melihat semua" on public.user_warnings;
create policy "User melihat peringatannya sendiri atau admin melihat semua"
  on public.user_warnings for select to authenticated
  using (auth.uid() = user_id or public.is_credo_admin());

drop policy if exists "Admin dapat mengirim peringatan resmi" on public.user_warnings;
create policy "Admin dapat mengirim peringatan resmi"
  on public.user_warnings for insert to authenticated
  with check (public.is_credo_admin());

drop policy if exists "User dapat menandai peringatan sudah dibaca atau admin mengubah" on public.user_warnings;
create policy "User dapat menandai peringatan sudah dibaca atau admin mengubah"
  on public.user_warnings for update to authenticated
  using (auth.uid() = user_id or public.is_credo_admin())
  with check (auth.uid() = user_id or public.is_credo_admin());

drop policy if exists "Admin dapat menghapus peringatan" on public.user_warnings;
create policy "Admin dapat menghapus peringatan"
  on public.user_warnings for delete to authenticated
  using (public.is_credo_admin());

-- ADMIN_AUDIT_LOGS (khusus Admin)
drop policy if exists "Hanya admin dapat melihat audit log" on public.admin_audit_logs;
create policy "Hanya admin dapat melihat audit log"
  on public.admin_audit_logs for select to authenticated
  using (public.is_credo_admin());

drop policy if exists "Hanya admin dapat menulis audit log" on public.admin_audit_logs;
create policy "Hanya admin dapat menulis audit log"
  on public.admin_audit_logs for insert to authenticated
  with check (public.is_credo_admin());
