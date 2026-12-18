// 6. Pengajuan & Transaksi: PIC Korlap menindaklanjuti penawaran 2027 per lokasi.
(function (root) {
  'use strict';
  const KETERANGAN = { perpanjangan: 'Perpanjangan kontrak', putus: 'Putus kontrak', konfirmasi: 'Perlu dikonfirmasi' };
  const METODE = { mini_kompetisi: 'Mini kompetisi', langsung: 'Negosiasi / transaksi langsung' };
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const when = (v) => (v ? new Date(v).toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '');

  // teks tampilan satu keputusan; dipakai juga oleh Rekap RAB
  function describe(row) {
    const keterangan = KETERANGAN[row?.keterangan] || '';
    return {
      keterangan,
      putus: row?.keterangan === 'putus',
      metode: row?.keterangan === 'perpanjangan' ? (METODE[row.metode] || '') : '',
      needsMethod: row?.keterangan === 'perpanjangan' && !METODE[row.metode],
      alasan: keterangan ? String(row.alasan_putus || '') : '',
      note: keterangan ? [row.updated_by_name, when(row.updated_at)].filter(Boolean).join(' · ') : ''
    };
  }

  function summarize(clients, renewalOf) {
    const out = { total: clients.length, kosong: 0, perpanjangan: 0, putus: 0, konfirmasi: 0, tanpaMetode: 0 };
    for (const c of clients) {
      const row = renewalOf(c.id);
      if (!KETERANGAN[row?.keterangan]) { out.kosong++; continue; }
      out[row.keterangan]++;
      if (describe(row).needsMethod) out.tanpaMetode++;
    }
    return out;
  }

  const api = { KETERANGAN, METODE, describe, summarize };
  root.RayPengajuan = api;
  if (!root.document) return;

  // ---------------------------------------------------------------- tampilan
  // deps: ready(), error(), isAdmin(), special(), clients() -> lokasi akun ini, korlaps(clientId) -> alias[], admins(client) -> nama[], renewal(clientId), save(clientId, keterangan, metode), saveAlasan(clientId, teks), reload()
  api.createPage = function (deps) {
    const $ = (s) => root.document.querySelector(s);
    const saving = new Set();
    const failed = new Map();

    function options(map, value, empty) {
      return `<option value="">${empty}</option>` + Object.entries(map).map(([k, v]) => `<option value="${k}"${k === value ? ' selected' : ''}>${v}</option>`).join('');
    }

    function line(client, number) {
      const row = deps.renewal(client.id);
      const info = describe(row);
      const id = esc(client.id);
      const off = saving.has(client.id) || deps.error() ? ' disabled' : '';
      const metode = row?.keterangan === 'perpanjangan'
        ? `<select data-pj-metode="${id}" aria-label="Metode perpanjangan ${esc(client.nama_client)}"${off}>${options(METODE, row.metode, 'Pilih metode…')}</select>`
        : '<small class="pj-muted">Muncul bila diperpanjang</small>';
      const alasan = info.keterangan
        ? `<textarea data-pj-alasan="${id}" rows="2" maxlength="500" placeholder="${info.putus ? 'Tulis alasan client putus kontrak…' : 'Tulis keterangan…'}" aria-label="Keterangan ${esc(client.nama_client)}"${off}>${esc(info.alasan)}</textarea>`
        : '<small class="pj-muted">Pilih keterangan perpanjangan dulu</small>';
      const note = saving.has(client.id) ? '<small>Menyimpan…</small>'
        : failed.has(client.id) ? `<small class="pj-error">Gagal disimpan: ${esc(failed.get(client.id))}</small>`
        : info.note ? `<small>${esc(info.note)}</small>` : '';
      return `<tr class="pj-${row?.keterangan || 'kosong'}"><td class="num">${esc(client.source_no ?? number)}</td>`
        + `<td class="pj-lokasi"><strong>${esc(client.nama_client)}</strong><small>${esc([client.cabang, client.korlap_raw && 'Korlap: ' + client.korlap_raw].filter(Boolean).join(' · '))}</small></td>`
        + `<td class="pj-admin" data-label="PIC Admin">${esc(client.admin_raw || '-')}</td>`
        + `<td data-label="Keterangan perpanjangan"><select data-pj-keterangan="${id}" aria-label="Keterangan perpanjangan ${esc(client.nama_client)}"${off}>${options(KETERANGAN, row?.keterangan, 'Belum diisi')}</select></td>`
        + `<td data-label="Metode perpanjangan">${metode}</td><td class="pj-alasan" data-label="Keterangan">${alasan}</td><td class="pj-note">${note}</td></tr>`;
    }

    function render() {
      const mine = deps.clients();
      const admin = deps.isAdmin();
      const korlapSelect = $('#pj-korlap');
      const aliases = [...new Set(mine.flatMap((c) => deps.korlaps(c.id)))].sort();
      const keep = korlapSelect.value;
      korlapSelect.innerHTML = '<option value="all">Semua korlap</option>' + aliases.map((a) => `<option value="${esc(a)}">${esc(a)}</option>`).join('');
      korlapSelect.value = aliases.includes(keep) ? keep : 'all';
      $('#pj-korlap-wrap').hidden = !admin && aliases.length <= 1;
      $('#pj-scope').textContent = admin ? 'Akun admin: menampilkan semua lokasi aktif.' : deps.special() ? 'Menampilkan lokasi aktif yang PIC Admin atau PIC Korlap-nya akun ini.' : 'Menampilkan lokasi aktif yang PIC Korlap-nya akun ini.';

      const adminSelect = $('#pj-admin');
      const admins = [...new Set(mine.flatMap((c) => deps.admins(c)))].sort();
      const keepAdmin = adminSelect.value;
      adminSelect.innerHTML = '<option value="all">Semua admin</option>' + admins.map((a) => `<option value="${esc(a)}">${esc(a)}</option>`).join('');
      adminSelect.value = admins.includes(keepAdmin) ? keepAdmin : 'all';
      $('#pj-admin-wrap').hidden = !admin && admins.length <= 1;

      const byKorlap = korlapSelect.value === 'all' ? mine : mine.filter((c) => deps.korlaps(c.id).includes(korlapSelect.value));
      const byPic = adminSelect.value === 'all' ? byKorlap : byKorlap.filter((c) => deps.admins(c).includes(adminSelect.value));
      const counts = summarize(byPic, deps.renewal);
      $('#pj-summary').innerHTML = [['Total lokasi', counts.total], ['Belum diisi', counts.kosong], ['Perpanjangan', counts.perpanjangan], ['Perlu dikonfirmasi', counts.konfirmasi], ['Putus kontrak', counts.putus], ['Metode belum dipilih', counts.tanpaMetode]]
        .map(([label, n]) => `<div><strong>${n}</strong><small>${label}</small></div>`).join('');

      const q = $('#pj-search').value.trim().toLocaleLowerCase('id');
      const wanted = $('#pj-filter').value;
      const rows = byPic.filter((c) => {
        const key = deps.renewal(c.id)?.keterangan || 'kosong';
        if (q && !(c.nama_client || '').toLocaleLowerCase('id').includes(q)) return false;
        if (wanted === 'tanpa-metode') return describe(deps.renewal(c.id)).needsMethod;
        return wanted === 'all' || key === wanted;
      });

      const statusEl = $('#pj-status');
      statusEl.textContent = deps.error() || (deps.ready() ? `Menampilkan ${rows.length} lokasi. Pilihan tersimpan otomatis.` : 'Memuat lokasi…');
      statusEl.classList.toggle('error', !!deps.error());
      const empty = !deps.ready() ? '' : mine.length ? 'Tidak ada lokasi yang cocok.' : 'Belum ada lokasi untuk akun ini. Hubungi admin untuk memeriksa pembagian korlap.';
      $('#pj-table').innerHTML = '<thead><tr><th>No</th><th>Lokasi</th><th>PIC Admin</th><th>Keterangan perpanjangan</th><th>Metode perpanjangan</th><th>Keterangan</th><th>Terakhir diubah</th></tr></thead>'
        + `<tbody>${rows.map((c, i) => line(c, i + 1)).join('') || `<tr><td colspan="7" class="hint pj-empty">${empty}</td></tr>`}</tbody>`;
    }

    async function save(clientId, keterangan, metode, alasan) {
      if (saving.has(clientId)) return;
      saving.add(clientId); failed.delete(clientId); render();
      const message = await (alasan === undefined ? deps.save(clientId, keterangan, metode) : deps.saveAlasan(clientId, alasan)).catch((e) => e.message || String(e));
      saving.delete(clientId);
      if (message) failed.set(clientId, message);
      render();
    }

    $('#pj-table').addEventListener('change', (event) => {
      const first = event.target.closest('[data-pj-keterangan]');
      const second = event.target.closest('[data-pj-metode]');
      const third = event.target.closest('[data-pj-alasan]');
      if (third) save(third.dataset.pjAlasan, '', '', third.value);
      else if (first) {
        const id = first.dataset.pjKeterangan;
        const old = deps.renewal(id);
        save(id, first.value, first.value === 'perpanjangan' ? (old?.metode || '') : '');
      } else if (second) save(second.dataset.pjMetode, 'perpanjangan', second.value);
    });
    $('#pj-search').addEventListener('input', render);
    $('#pj-korlap').addEventListener('change', render);
    $('#pj-admin').addEventListener('change', render);
    $('#pj-filter').addEventListener('change', render);
    $('#pj-refresh').addEventListener('click', () => { failed.clear(); deps.reload(); });

    return { render, reset() { saving.clear(); failed.clear(); $('#pj-table').innerHTML = ''; $('#pj-summary').innerHTML = ''; $('#pj-search').value = ''; $('#pj-admin').value = 'all'; $('#pj-filter').value = 'all'; } };
  };
})(typeof window !== 'undefined' ? window : globalThis);
