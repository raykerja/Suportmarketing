// Rekap RAB 2026-2027: jembatan HANYA BACA dari spreadsheet rekap ke Edge Function `marketing`.
// Pengganti kunci service account. ID sheet dan kata sandi disimpan di Script Properties, tidak di kode.
//   RAB_SHEET_ID : ID spreadsheet rekap
//   RAB_SECRET   : kata sandi acak, sama dengan secret server RAB2627_SCRIPT_SECRET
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
    return jawab({ ok: true, valueRanges: valueRanges });
  } catch (err) {
    console.error(err);
    return jawab({ ok: false, error: 'sheet tidak terbaca' });
  }
}

function jawab(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
