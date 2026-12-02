-- Pengajuan & Transaksi: alasan putus kontrak, diisi PIC Korlap/admin (aturan akses sama dengan keterangan perpanjangan).
-- Kolom hanya boleh terisi bila keterangan = putus; berpindah ke keterangan lain mengosongkannya.
alter table public.marketing_renewals add column alasan_putus text not null default '';
alter table public.marketing_renewals add constraint marketing_renewals_alasan_panjang check (char_length(alasan_putus) <= 500);
alter table public.marketing_renewals add constraint marketing_renewals_alasan_hanya_putus check (alasan_putus = '' or keterangan = 'putus');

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
    alasan_putus = case when excluded.keterangan = 'putus' then public.marketing_renewals.alasan_putus else '' end,
    updated_by = excluded.updated_by, updated_by_name = excluded.updated_by_name, updated_at = now();
end $$;

-- Mengisi/mengubah alasan; hanya untuk lokasi yang sudah berketerangan putus. Teks kosong = menghapus alasan.
create function public.marketing_set_alasan_putus(p_client_id uuid, p_alasan text)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_name text;
  v_khusus boolean;
  v_alasan text := btrim(coalesce(p_alasan, ''));
begin
  select coalesce(nullif(display_name, ''), email), akses_khusus_rab into v_name, v_khusus
    from public.marketing_members where user_id = auth.uid() and active;
  if not found then raise exception 'Akun tidak aktif' using errcode = '42501'; end if;
  if not public.marketing_is_admin() and not exists (
      select 1 from public.marketing_client_pics p
      join public.marketing_pic_aliases a on a.alias = p.alias and a.pic_role = p.pic_role
      where p.client_id = p_client_id and a.user_id = auth.uid() and (p.pic_role = 'korlap' or v_khusus)) then
    raise exception 'Hanya PIC Korlap lokasi ini atau admin yang boleh mengisi' using errcode = '42501';
  end if;
  if char_length(v_alasan) > 500 then raise exception 'Alasan maksimal 500 karakter'; end if;
  update public.marketing_renewals set alasan_putus = v_alasan, updated_by = auth.uid(), updated_by_name = v_name, updated_at = now()
    where client_id = p_client_id and keterangan = 'putus'
      and exists (select 1 from public.marketing_clients where id = p_client_id and status = 'aktif');
  if not found then raise exception 'Alasan hanya bisa diisi untuk lokasi berketerangan Putus kontrak'; end if;
end $$;
revoke all on function public.marketing_set_alasan_putus(uuid, text) from public, anon;
grant execute on function public.marketing_set_alasan_putus(uuid, text) to authenticated;
