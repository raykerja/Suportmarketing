// Rekap RAB 2026-2027: jembatan HANYA BACA dari spreadsheet rekap ke Edge Function `marketing`.
// Juga membaca daftar folder dan file RAB di Drive (nama dan ID saja, tidak mengubah apa pun).
// Pengganti kunci service account. ID dan kata sandi disimpan di Script Properties, tidak di kode.
//   RAB_SHEET_ID  : ID spreadsheet rekap
//   RAB_FOLDER_ID : ID folder "DATA RAB 2026-2027"
//   RAB_SECRET    : kata sandi acak, sama dengan secret server RAB2627_SCRIPT_SECRET
// Properti berawalan DAFTAR_ dibuat otomatis (simpanan daftar file), jangan diubah.
// Izin ada di appsscript.json (Drive hanya baca). Setelah dipasang, jalankan pasangJadwal sekali.
// Deploy sebagai Web app: Execute as = Me. Setiap permintaan wajib membawa kata sandi.

// [nama tab, baris pertama, baris terakhir, jumlah kolom]
// Tab tahun hanya baris 4-483: blok anggaran internal di bawah tabel tidak pernah dibaca.
var RENTANG = [['2026', 4, 483, 55], ['2027', 4, 483, 55]];

function doPost(e) {
  var prop = PropertiesService.getScriptProperties();
  var secret = prop.getProperty('RAB_SECRET') || '';
  var body = {};
  try { body = JSON.parse(e.postData.contents); } catch (err) { body = {}; }
  // kata sandi pendek atau belum diisi = selalu ditolak
  if (secret.length < 32 || body.secret !== secret) return jawab({ ok: false, error: 'ditolak' });
  try {
    var ss = SpreadsheetApp.openById(prop.getProperty('RAB_SHEET_ID'));
    var valueRanges = RENTANG.map(function (r) {
      var sheet = ss.getSheetByName(r[0]);
      if (!sheet) throw new Error('Tab tidak ada: ' + r[0]);
      var akhir = Math.min(r[2], sheet.getLastRow());
      return { values: akhir < r[1] ? [] : sheet.getRange(r[1], 1, akhir - r[1] + 1, r[3]).getValues() };
    });
    // gagal membaca daftar Drive tidak boleh menghilangkan rekap dari sheet
    var drive = { folders: [], folderError: '' };
    try {
      var tersimpan = bacaDaftar(prop);
      if (!tersimpan) drive.folderError = 'daftar folder Drive belum dibuat';
      else {
        drive.folders = tersimpan.data;
        drive.folderError = peringatanUsang(tersimpan.waktu, new Date());
      }
    } catch (err) {
      console.error(err);
      drive.folderError = 'daftar folder Drive tidak terbaca';
    }
    return jawab({ ok: true, valueRanges: valueRanges, folders: drive.folders, folderError: drive.folderError });
  } catch (err) {
    console.error(err);
    return jawab({ ok: false, error: 'sheet tidak terbaca' });
  }
}

// ---- Folder Drive: DATA RAB 2026-2027 > PIC > lokasi > "RAB 2026" / "RAB 2027" > file. Hanya membaca daftar nama.
// Memindai 548 folder terukur 73-79 detik, melewati batas tunggu server 60 detik. Karena itu pemindaian
// dijalankan terjadwal dan hasilnya disimpan; permintaan web hanya membaca hasil simpanan.
// Satu permintaan per folder: kueri gabungan "a in parents or b in parents" terbukti hanya menemukan 3 dari 548 folder.
var JENIS_FOLDER = 'application/vnd.google-apps.folder';
var JENIS_SHEET = 'application/vnd.google-apps.spreadsheet';
var MENIT_JADWAL = 10;
// Satu pindaian = 548 permintaan UrlFetch. Tiap 10 menit menghabiskan jatah harian akun, jadi cukup sekali sejam.
var MENIT_PINDAI = 60;
var JAM_MULAI = 6, JAM_SELESAI = 20; // WIB; di luar jam ini tidak memindai (hemat kuota harian)
var JAM_SUSUN_ULANG = 6; // susunan folder (PIC, lokasi, tahun) dibaca ulang tiap sekian jam; isi file tiap jadwal

function isiBanyak(ids) {
  var token = ScriptApp.getOAuthToken();
  var hasil = {};
  var antre = ids.map(function (id) { return { id: id, halaman: '' }; });
  var gagal = 0;
  while (antre.length) {
    var paket = antre.splice(0, 40);
    var jawaban = UrlFetchApp.fetchAll(paket.map(function (p) {
      return {
        url: 'https://www.googleapis.com/drive/v3/files?pageSize=1000&supportsAllDrives=true&includeItemsFromAllDrives=true'
          + '&fields=' + encodeURIComponent('nextPageToken,files(id,name,mimeType)')
          + '&q=' + encodeURIComponent("'" + p.id + "' in parents and trashed = false")
          + (p.halaman ? '&pageToken=' + encodeURIComponent(p.halaman) : ''),
        headers: { Authorization: 'Bearer ' + token },
        muteHttpExceptions: true
      };
    }));
    var ulang = [];
    jawaban.forEach(function (j, i) {
      var p = paket[i];
      if (j.getResponseCode() !== 200) {
        if (j.getResponseCode() === 404) throw new Error('Folder tidak ditemukan');
        console.warn('Drive HTTP ' + j.getResponseCode() + ': ' + j.getContentText().slice(0, 200));
        ulang.push(p);
        return;
      }
      var data = JSON.parse(j.getContentText());
      hasil[p.id] = (hasil[p.id] || []).concat(data.files || []);
      if (data.nextPageToken) antre.push({ id: p.id, halaman: data.nextPageToken });
    });
    if (ulang.length) {
      // daftar yang tidak lengkap lebih berbahaya daripada gagal: menyerah setelah 4 kali
      if (++gagal > 4) throw new Error('Drive terus menolak permintaan');
      Utilities.sleep(1000 * gagal);
      antre = ulang.concat(antre);
    }
  }
  return hasil;
}

function subfolder(isi, indukIds) {
  var out = [];
  indukIds.forEach(function (induk) {
    (isi[induk] || []).forEach(function (f) {
      if (f.mimeType === JENIS_FOLDER) out.push({ id: f.id, nama: f.name, induk: induk });
    });
  });
  return out;
}

function susunanFolder(akar) {
  var pic = subfolder(isiBanyak([akar]), [akar]);
  if (!pic.length) throw new Error('Folder induk kosong atau tidak bisa dibuka');
  var idPic = pic.map(function (f) { return f.id; });
  var lokasi = subfolder(isiBanyak(idPic), idPic);
  var namaLokasi = {};
  lokasi.forEach(function (f) { namaLokasi[f.id] = f.nama; });
  var idLokasi = lokasi.map(function (f) { return f.id; });
  return subfolder(isiBanyak(idLokasi), idLokasi)
    .filter(function (f) { return /^RAB\s*202[67]$/i.test(f.nama.trim()); })
    .map(function (f) { return { lokasi: namaLokasi[f.induk], tahun: f.nama.trim().slice(-4), folder: f.id }; });
}

function isiFile(susunan) {
  var isi = isiBanyak(susunan.map(function (f) { return f.folder; }));
  return susunan.map(function (f) {
    return {
      lokasi: f.lokasi, tahun: f.tahun, folder: f.folder,
      // hanya Excel, Google Sheet, dan PDF; berkas sementara Excel (~$) dilewati
      files: (isi[f.folder] || []).filter(function (x) {
        return x.name.indexOf('~$') !== 0 && (x.mimeType === JENIS_SHEET || /\.(xlsx|xlsm|xls|pdf)$/i.test(x.name));
      }).map(function (x) { return { id: x.id, name: x.name }; })
    };
  });
}

// ---- Simpanan: dimampatkan dan dipotong karena satu Script Property maksimal 9 KB (total 500 KB).
function bacaDaftar(prop) {
  var meta = JSON.parse(prop.getProperty('DAFTAR_META') || 'null');
  if (!meta) return null;
  var teks = '';
  for (var i = 0; i < meta.n; i++) {
    var potongan = prop.getProperty('DAFTAR_' + meta.versi + '_' + i);
    if (!potongan) throw new Error('Simpanan daftar tidak utuh');
    teks += potongan;
  }
  var blob = Utilities.newBlob(Utilities.base64Decode(teks), 'application/x-gzip');
  return { data: JSON.parse(Utilities.ungzip(blob).getDataAsString('UTF-8')), waktu: meta.waktu, waktuSusunan: meta.waktuSusunan };
}

function simpanDaftar(prop, data, waktu, waktuSusunan) {
  var teks = Utilities.base64Encode(Utilities.gzip(Utilities.newBlob(JSON.stringify(data), 'application/json')).getBytes());
  var versi = String(waktu);
  var baru = {};
  var n = 0;
  for (var i = 0; i < teks.length; i += 8000) baru['DAFTAR_' + versi + '_' + n++] = teks.slice(i, i + 8000);
  prop.setProperties(baru);
  // penunjuk diganti setelah semua potongan baru tersimpan, baru potongan lama dibuang
  prop.setProperty('DAFTAR_META', JSON.stringify({ versi: versi, n: n, waktu: waktu, waktuSusunan: waktuSusunan }));
  prop.getKeys().forEach(function (k) {
    if (k.indexOf('DAFTAR_') === 0 && k !== 'DAFTAR_META' && k.indexOf('DAFTAR_' + versi + '_') !== 0) prop.deleteProperty(k);
  });
}

function jamWib(tanggal) {
  return Number(Utilities.formatDate(tanggal, 'Asia/Jakarta', 'H'));
}

// peringatan hanya pada jam kerja; satu jam pertama diberi kelonggaran karena semalam memang tidak memindai
function peringatanUsang(waktu, sekarang) {
  var jam = jamWib(sekarang);
  var menit = Math.round((sekarang.getTime() - waktu) / 60000);
  if (jam > JAM_MULAI && jam < JAM_SELESAI && menit > 3 * MENIT_PINDAI) return 'daftar file Drive belum diperbarui sejak ' + menit + ' menit lalu';
  return '';
}

// paksa = abaikan jam kerja dan baca ulang seluruh susunan folder
function perbaruiDaftar(paksa) {
  var jam = jamWib(new Date());
  if (!paksa && (jam < JAM_MULAI || jam >= JAM_SELESAI)) return null;
  var kunci = LockService.getScriptLock();
  if (!kunci.tryLock(1000)) return null; // pemindaian sebelumnya masih berjalan
  try {
    var mulai = Date.now();
    var prop = PropertiesService.getScriptProperties();
    // dihitung dari percobaan terakhir, supaya pindaian yang gagal pun tidak diulang tiap 10 menit
    var coba = Number(prop.getProperty('TERAKHIR_COBA') || 0);
    if (!paksa && mulai - coba < (MENIT_PINDAI - 5) * 60000) return null;
    prop.setProperty('TERAKHIR_COBA', String(mulai));
    var akar = prop.getProperty('RAB_FOLDER_ID');
    if (!akar) throw new Error('RAB_FOLDER_ID belum diisi');
    var lama = null;
    try { lama = bacaDaftar(prop); } catch (err) { console.warn(err); }
    var data = null;
    var waktuSusunan = mulai;
    if (!paksa && lama && mulai - lama.waktuSusunan < JAM_SUSUN_ULANG * 3600000) {
      try {
        data = isiFile(lama.data);
        waktuSusunan = lama.waktuSusunan;
      } catch (err) {
        // mis. ada folder dihapus: susunan dibaca ulang di bawah
        console.warn(err);
      }
    }
    if (!data) data = isiFile(susunanFolder(akar));
    // gagal di tengah jalan tidak sampai ke sini, jadi simpanan lama tetap utuh
    simpanDaftar(prop, data, mulai, waktuSusunan);
    var file = data.reduce(function (n, d) { return n + d.files.length; }, 0);
    var ringkas = 'Folder tahun: ' + data.length + ', file: ' + file + ', ' + Math.round((Date.now() - mulai) / 1000) + ' detik';
    console.log(ringkas);
    return ringkas;
  } finally {
    kunci.releaseLock();
  }
}

// dipanggil pemicu terjadwal
function segarkanDaftar() {
  perbaruiDaftar(false);
}

// Jalankan SEKALI dari editor: membuat jadwal, mengisi daftar pertama, lalu memeriksa simpanannya.
function pasangJadwal() {
  ScriptApp.getProjectTriggers().forEach(function (p) {
    if (p.getHandlerFunction() === 'segarkanDaftar') ScriptApp.deleteTrigger(p);
  });
  ScriptApp.newTrigger('segarkanDaftar').timeBased().everyMinutes(MENIT_JADWAL).create();
  console.log('Jadwal terpasang: tiap ' + MENIT_JADWAL + ' menit, pukul ' + JAM_MULAI + '.00-' + JAM_SELESAI + '.00 WIB');
  if (!perbaruiDaftar(true)) throw new Error('Pemindaian lain sedang berjalan, coba lagi 2 menit lagi');
  var mulai = Date.now();
  var cek = bacaDaftar(PropertiesService.getScriptProperties());
  console.log('Simpanan terbaca: ' + cek.data.length + ' folder dalam ' + (Date.now() - mulai) + ' milidetik');
}

function jawab(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
