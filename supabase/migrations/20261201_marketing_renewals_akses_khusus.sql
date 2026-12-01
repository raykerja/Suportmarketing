-- Pengecualian per akun: staf bertanda akses_khusus_rab boleh membuka Rekap RAB dan Pengajuan & Transaksi,
-- hanya untuk lokasi yang PIC-nya (Admin atau Korlap) dipetakan ke akunnya. Tanda diisi pemilik langsung di database
-- (marketing_members tidak punya policy tulis, jadi pengguna tidak bisa memberi dirinya sendiri).
alter table public.marketing_members add column akses_khusus_rab boolean not null default false;

drop policy "renewals read admin or korlap" on public.marketing_renewals;
create policy "renewals read admin or korlap" on public.marketing_renewals for select to authenticated
  using (exists (select 1 from public.marketing_members where user_id = auth.uid() and active)
    and (public.marketing_is_admin() or exists (
      select 1 from public.marketing_clients c
      join public.marketing_client_pics p on p.client_id = c.id
      join public.marketing_pic_aliases a on a.alias = p.alias and a.pic_role = p.pic_role
      join public.marketing_members m on m.user_id = a.user_id
      where c.id = marketing_renewals.client_id and c.status = 'aktif' and a.user_id = auth.uid()
        and (p.pic_role = 'korlap' or m.akses_khusus_rab))));

create or replace function public.marketing_set_renewal(p_client_id uuid, p_keterangan text, p_metode text default '')
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_name text;
  v_khusus boolean;
  v_keterangan text := coalesce(p_keterangan, '');
  v_metode text := coalesce(p_metode, '');
begin
  select coalesce(nullif(display_name, ''), email), akses_khusus_rab into v_name, v_khusus
    from public.marketing_members where user_id = auth.uid() and active;
  if not found then raise exception 'Akun tidak aktif' using errcode = '42501'; end if;
  if not exists (select 1 from public.marketing_clients where id = p_client_id and status = 'aktif') then
    raise exception 'Lokasi tidak ditemukan atau sudah diarsipkan';
  end if;
  if not public.marketing_is_admin() and not exists (
      select 1 from public.marketing_client_pics p
      join public.marketing_pic_aliases a on a.alias = p.alias and a.pic_role = p.pic_role
      where p.client_id = p_client_id and a.user_id = auth.uid() and (p.pic_role = 'korlap' or v_khusus)) then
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
