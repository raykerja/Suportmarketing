-- Pengajuan & Transaksi: keputusan perpanjangan kontrak 2027 per lokasi, diisi PIC Korlap.
-- Satu baris per client (dipakai bersama bila korlapnya lebih dari satu). Menulis hanya lewat marketing_set_renewal.
-- Dibaca admin (semua) dan korlap (hanya lokasinya).
create table public.marketing_renewals (
  client_id uuid primary key references public.marketing_clients(id) on delete cascade,
  keterangan text not null check (keterangan in ('perpanjangan', 'putus', 'konfirmasi')),
  metode text not null default '' check (metode in ('', 'mini_kompetisi', 'langsung')),
  updated_by uuid not null references auth.users(id),
  updated_by_name text not null default '',
  updated_at timestamptz not null default now(),
  constraint marketing_renewals_metode_hanya_perpanjangan check (metode = '' or keterangan = 'perpanjangan')
);
alter table public.marketing_renewals enable row level security;
create policy "renewals read admin or korlap" on public.marketing_renewals for select to authenticated
  using (exists (select 1 from public.marketing_members where user_id = auth.uid() and active)
    and (public.marketing_is_admin() or exists (
      select 1 from public.marketing_clients c
      join public.marketing_client_pics p on p.client_id = c.id and p.pic_role = 'korlap'
      join public.marketing_pic_aliases a on a.alias = p.alias and a.pic_role = p.pic_role
      where c.id = marketing_renewals.client_id and c.status = 'aktif' and a.user_id = auth.uid())));
revoke all on public.marketing_renewals from anon, authenticated;
grant select on public.marketing_renewals to authenticated;

-- p_keterangan kosong = kembali ke "Belum diisi" (baris dihapus).
create function public.marketing_set_renewal(p_client_id uuid, p_keterangan text, p_metode text default '')
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_name text;
  v_keterangan text := coalesce(p_keterangan, '');
  v_metode text := coalesce(p_metode, '');
begin
  select coalesce(nullif(display_name, ''), email) into v_name
    from public.marketing_members where user_id = auth.uid() and active;
  if not found then raise exception 'Akun tidak aktif' using errcode = '42501'; end if;
  if not exists (select 1 from public.marketing_clients where id = p_client_id and status = 'aktif') then
    raise exception 'Lokasi tidak ditemukan atau sudah diarsipkan';
  end if;
  if not public.marketing_is_admin() and not exists (
      select 1 from public.marketing_client_pics p
      join public.marketing_pic_aliases a on a.alias = p.alias and a.pic_role = p.pic_role
      where p.client_id = p_client_id and p.pic_role = 'korlap' and a.user_id = auth.uid()) then
    raise exception 'Hanya PIC Korlap lokasi ini atau admin yang boleh mengisi' using errcode = '42501';
  end if;
  if v_keterangan = '' then
    delete from public.marketing_renewals where client_id = p_client_id;
    return;
  end if;
  if v_keterangan <> 'perpanjangan' then v_metode := ''; end if;
  insert into public.marketing_renewals(client_id, keterangan, metode, updated_by, updated_by_name)
    values (p_client_id, v_keterangan, v_metode, auth.uid(), v_name)
  on conflict (client_id) do update set keterangan = excluded.keterangan, metode = excluded.metode,
    updated_by = excluded.updated_by, updated_by_name = excluded.updated_by_name, updated_at = now();
end $$;
revoke all on function public.marketing_set_renewal(uuid, text, text) from public, anon;
grant execute on function public.marketing_set_renewal(uuid, text, text) to authenticated;
