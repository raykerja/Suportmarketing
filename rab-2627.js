// 5. Rekap RAB 2026-2027 (hanya baca, admin): client dari database portal; hasil dan checklist dari spreadsheet yang diisi bot rekap-rab;
// dua kolom terakhir dari menu Pengajuan & Transaksi.
(function (root) {
  'use strict';
  const YEARS = ['2026', '2027'];
  const LABELS = { none: ['Belum ada', 'n'], wait: ['Menunggu cek', 'y'], ok: ['Sesuai', 'g'], nominal: ['Nominal sudah ada', 'g'], fix: ['Perlu diperbaiki', 'r'], manual: ['Perlu dicek manual', 'r'] };
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const rupiah = (n) => 'Rp ' + Math.round(Math.abs(n)).toLocaleString('id-ID');
  const driveUrl = (v) => (/^https:\/\/(drive|docs)\.google\.com\//.test(String(v || '')) ? String(v) : '');
  // file Excel yang disalin manual dari Drive bisa berbentuk docs.google.com/spreadsheets/d/ID
  const fileId = (v) => (/\/(?:file|spreadsheets)\/d\/([A-Za-z0-9_-]+)/.exec(driveUrl(v)) || [])[1] || '';

  // Pratinjau Drive (/file/d/ID/preview) terbukti gagal untuk .xlsx; tampilan Google Sheets bisa membukanya. PDF tetap lewat Drive.
  function previewUrls(id, name) {
    if (/\.pdf$/i.test(String(name || ''))) return { frame: `https://drive.google.com/file/d/${id}/preview`, open: `https://drive.google.com/file/d/${id}/view` };
    const sheet = `https://docs.google.com/spreadsheets/d/${id}/edit`;
    return { frame: sheet + '?rm=minimal', open: sheet };
  }

  // Satu tahun satu client. bot = { rows: [baris sheet tahun], files: [baris STATUS BOT] }
  function summarizeYear(bot) {
    // teks biasa di kolom link tidak dihitung sebagai RAB
    const rows = (bot?.rows || []).filter((r) => fileId(r.link));
    const files = (bot?.files || []).filter((f) => !['DIGANTI', 'HILANG'].includes(f.status));
    const has = (s) => files.some((f) => f.status === s);
    let status = 'none';
    if (has('PERLU DICEK')) status = 'fix';
    else if (has('PERLU MANUSIA')) status = 'manual';
    else if (has('BERUBAH')) status = 'wait';
    else if (rows.length) status = rows.every((r) => r.checked && !/[?&]k=/.test(r.link)) ? 'ok' : 'wait';
    else if (files.length) status = 'wait';
    // file di folder Drive yang belum tercatat di sheet belum diperiksa
    const checked = new Set(rows.map((r) => fileId(r.link)));
    if (status === 'ok' && files.some((f) => f.drive && !checked.has(fileId(f.link)))) status = 'wait';

    // daftar berkas yang berlaku (untuk preview)
    const found = new Map();
    for (const f of files) {
      const id = fileId(f.link);
      if (id) found.set(id, { id, name: f.name || 'File RAB' });
    }
    for (const r of rows) {
      const id = fileId(r.link);
      if (id && !found.has(id)) found.set(id, { id, name: 'File RAB' });
    }
    const list = [...found.values()].sort((a, b) => a.id.localeCompare(b.id));
    // nominal belum muncul (total kontrak kosong) = belum selesai dicek, walau file sudah ada
    // nominal = semua baris RAB tahun itu sudah punya total kontrak; ditampilkan walau bot belum selesai memeriksa
    const complete = rows.length > 0 && rows.every((r) => Number.isFinite(r.totalKontrak));
    if (status === 'ok' && !complete) status = 'wait';
    else if (status === 'wait' && complete && files.length) status = 'nominal';
    return {
      status,
      files: list,
      folder: driveUrl(bot?.folder) || driveUrl((files.find((f) => driveUrl(f.folder)) || {}).folder),
      total: complete ? rows.reduce((sum, r) => sum + r.totalKontrak, 0) : null,
      services: [...new Set(rows.map((r) => String(r.komoditas || '').trim().toUpperCase()))].sort()
    };
  }

  function compare(a, b) {
    if (a.total === null || b.total === null) return null;
    // nama jasa tanpa keterangan periode, mis. "KEAMANAN FEB-DES" -> "KEAMANAN"
    const base = (list) => [...new Set(list.map((s) => s.split(' ')[0]))].sort().join(',');
    return { before: a.total, after: b.total, diff: b.total - a.total, mismatch: base(a.services) !== base(b.services) };
  }

  function buildRows(clients, bot) {
    return clients.map((c) => {
      const years = {};
      for (const y of YEARS) years[y] = summarizeYear(bot?.[c.id]?.[y]);
      return { client: c, years, compare: compare(years['2026'], years['2027']) };
    });
  }

  const api = { summarizeYear, compare, buildRows, previewUrls, LABELS };
  root.RayRab2627 = api;
  if (!root.document) return;

  // ---------------------------------------------------------------- tampilan
  // Hanya baca. deps: clients() -> client aktif (kosong bila bukan admin), userId(), clientsReady(), loadBot(), renewal(id), renewalLoaded(), renewalError()
  api.createPage = function (deps) {
    const $ = (s) => root.document.querySelector(s);
    let bot = {}, loaded = false, loading = false, botError = '', folderError = '', owner = null;

    // link folder diminta terpisah supaya tetap tampil walau rekap gagal dibaca
    async function showFolder() {
      const user = deps.userId();
      if (!user) return;
      const url = driveUrl(await deps.loadFolder().catch(() => ''));
      if (deps.userId() !== user || !url) return;
      $('#rab2627-folder-link').href = url;
      $('#rab2627-folder').hidden = false;
    }

    function reset() {
      $('#rab2627-folder').hidden = true;
      $('#rab2627-folder-link').removeAttribute('href');
      bot = {}; loaded = false; loading = false; botError = ''; folderError = ''; owner = null;
      $('#rab2627-table').innerHTML = '';
    }

    async function load() {
      if (loading) return;
      const user = deps.userId();
      if (!user) return;
      loading = true; owner = user; render();
      const b = await deps.loadBot().catch((e) => ({ error: e.message || String(e) }));
      if (deps.userId() !== user || owner !== user) return;
      botError = b.error || ''; bot = botError ? {} : (b.data || {}); folderError = b.folderError || '';
      loaded = true; loading = false; render();
    }

    function yearCells(row, y) {
      const info = row.years[y];
      const known = loaded && !botError;
      const [label, tone] = LABELS[info.status];
      const folder = info.folder ? `<a href="${esc(info.folder)}" target="_blank" rel="noopener">Buka folder</a>` : '<small>-</small>';
      const preview = info.files.length
        ? info.files.map((f, i) => `<button type="button" class="r27-view" data-r27-file="${esc(f.id)}" data-r27-name="${esc(f.name)}" data-r27-title="${esc(`${row.client.nama_client} - RAB ${y} - ${f.name}`)}">Lihat${info.files.length > 1 ? ' ' + (i + 1) : ''}</button>`).join(' ')
        : '<small>-</small>';
      // hanya tampilan: dicentang bila file RAB ada di Drive DAN nominal total kontrak sudah muncul; file ada tapi nominal belum = tidak dicentang, label "Menunggu cek"
      const check = `<input type="checkbox" disabled aria-label="RAB ${y} ${esc(row.client.nama_client)} sudah dibuat" data-r27-check="${y}"${known && info.files.length && info.total !== null && !['fix', 'manual'].includes(info.status) ? ' checked' : ''}>`
        + (known ? `<span class="r27-badge ${tone}">${esc(label)}</span>` : '<span class="r27-badge n">Data bot belum ada</span>');
      return `<td>${folder}</td><td class="r27-center">${preview}</td><td class="r27-center">${check}</td>`;
    }

    function compareCell(row) {
      if (!loaded || botError) return '<small>-</small>';
      const c = row.compare;
      if (!c) return '<span class="r27-badge n">Belum lengkap</span>';
      const sign = c.diff > 0 ? '+' : c.diff < 0 ? '-' : '';
      return `<div class="r27-compare"><span>2026</span><b>${rupiah(c.before)}</b><span>2027</span><b>${rupiah(c.after)}</b><span>Selisih</span><b class="${c.diff < 0 ? 'down' : 'up'}">${sign}${rupiah(c.diff)}</b></div>`
        + (c.mismatch ? '<small class="r27-stale">Jenis jasa kedua tahun berbeda</small>' : '');
    }

    function renewalCells(row) {
      if (!deps.renewalLoaded() || deps.renewalError()) return '<td><small>-</small></td><td><small>-</small></td><td><small>-</small></td>';
      const info = deps.renewal(row.client.id);
      const keterangan = info?.keterangan ? `${esc(info.keterangan)}<small class="r27-by">${esc(info.note)}</small>` : '<span class="r27-badge n">Belum diisi</span>';
      const metode = info?.metode ? esc(info.metode) : info?.needsMethod ? '<span class="r27-badge y">Belum dipilih</span>' : '<small>-</small>';
      return `<td class="r27-renewal">${keterangan}</td><td class="r27-renewal">${metode}</td><td class="r27-renewal r27-alasan">${info?.alasan ? esc(info.alasan) : info?.putus ? '<span class="r27-badge y">Belum diisi</span>' : '<small>-</small>'}</td>`;
    }

    function render() {
      const clients = deps.clients();
      const picSelect = $('#rab2627-pic');
      const pics = [...new Set(clients.map((c) => c.admin_raw).filter(Boolean))].sort();
      const keep = picSelect.value;
      picSelect.innerHTML = '<option value="all">Semua PIC Admin</option>' + pics.map((p) => `<option value="${esc(p)}">${esc(p)}</option>`).join('');
      picSelect.value = pics.includes(keep) ? keep : 'all';

      const all = buildRows(clients, bot);
      const q = $('#rab2627-search').value.trim().toLocaleLowerCase('id');
      const wanted = $('#rab2627-status-filter').value;
      const rows = all.filter((r) => (!q || (r.client.nama_client || '').toLocaleLowerCase('id').includes(q))
        && (picSelect.value === 'all' || r.client.admin_raw === picSelect.value)
        && (wanted === 'all' || YEARS.some((y) => r.years[y].status === wanted)));

      const statusEl = $('#rab2627-status');
      statusEl.textContent = deps.renewalError() ? deps.renewalError() : !deps.clientsReady() ? 'Memuat daftar client…' : loading ? 'Memuat data rekap…' : botError ? 'Data rekap belum tersambung: ' + botError : `Menampilkan ${rows.length} lokasi.` + (folderError ? ' Peringatan: ' + folderError + '.' : '');
      statusEl.classList.toggle('error', !!(botError || folderError || deps.renewalError()));

      const sub = '<th>Folder lokasi</th><th>Preview</th><th>Checklist</th>';
      const head = '<thead><tr><th rowspan="2">No</th><th rowspan="2">Lokasi</th><th colspan="3" class="r27-center">RAB 2026</th><th colspan="3" class="r27-center">RAB 2027</th>'
        + '<th rowspan="2">Rekap perbandingan<br><small>total kontrak</small></th><th rowspan="2">PIC Admin</th><th rowspan="2">PIC Lapangan</th><th rowspan="2">PIC User</th>'
        + '<th rowspan="2">Keterangan perpanjangan</th><th rowspan="2">Metode perpanjangan</th><th rowspan="2">Keterangan</th></tr>'
        + `<tr>${sub}${sub}</tr></thead>`;
      // baris putus kontrak ditandai merah
      const mark = (r) => (deps.renewalLoaded() && !deps.renewalError() && deps.renewal(r.client.id)?.putus ? ' class="r27-putus"' : '');
      const body = rows.map((r, i) => `<tr${mark(r)}><td class="num">${esc(r.client.source_no ?? i + 1)}</td><td class="r27-name">${esc(r.client.nama_client)}</td>${yearCells(r, '2026')}${yearCells(r, '2027')}`
        + `<td>${compareCell(r)}</td><td>${esc(r.client.admin_raw || '-')}</td><td>${esc(r.client.korlap_raw || '-')}</td><td>${esc(r.client.pic_user || '-')}</td>${renewalCells(r)}</tr>`).join('');
      $('#rab2627-table').innerHTML = head + `<tbody>${body || `<tr><td colspan="15" class="hint">${deps.clientsReady() ? 'Tidak ada lokasi yang cocok.' : ''}</td></tr>`}</tbody>`;
    }

    $('#rab2627-search').addEventListener('input', render);
    $('#rab2627-pic').addEventListener('change', render);
    $('#rab2627-status-filter').addEventListener('change', render);
    $('#rab2627-refresh').addEventListener('click', load);
    $('#rab2627-table').addEventListener('click', (event) => {
      const button = event.target.closest('[data-r27-file]');
      if (!button || !/^[A-Za-z0-9_-]+$/.test(button.dataset.r27File)) return;
      const urls = previewUrls(button.dataset.r27File, button.dataset.r27Name);
      $('#rab2627-preview-title').textContent = button.dataset.r27Title;
      $('#rab2627-preview-frame').src = urls.frame;
      $('#rab2627-preview-link').href = urls.open;
      $('#rab2627-preview').showModal();
    });
    $('#rab2627-preview-close').addEventListener('click', () => $('#rab2627-preview').close());
    $('#rab2627-preview').addEventListener('close', () => { $('#rab2627-preview-frame').src = 'about:blank'; });

    return { load, render, reset, open() { if ($('#rab2627-folder').hidden) showFolder(); if (!loaded) load(); else render(); } };
  };
})(typeof window !== 'undefined' ? window : globalThis);
