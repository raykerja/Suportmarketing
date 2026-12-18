VERSION: 2026-12-18 (Pengajuan: saringan PIC Admin)
DATE: 2026-12-18
ADDED: Saringan "PIC Admin" di Pengajuan & Transaksi; ringkasan angka mengikuti saringan.
NOTES: Hanya web (pengajuan.js, app.js, index.html, theme-ray.css), tanpa migrasi dan tanpa perubahan hak akses. Diuji lokal dengan daftar 274 lokasi; belum diuji dengan login asli.

VERSION: 2026-12-14b (Rekap RAB: nominal tampil lebih awal)
DATE: 2026-12-14
CHANGED: Total kontrak per tahun ditampilkan begitu semua baris RAB tahun itu punya TOTAL KONTRAK, tanpa menunggu bot mencentang. Status baru "Nominal sudah ada" (dicentang) di tabel dan filter. Perlu diperbaiki / Perlu dicek manual tetap tidak dicentang tetapi nominalnya tampil.
NOTES: Hanya web (rab-2627.js, index.html ?v=20261214-2), tanpa migrasi. Diuji data contoh; belum diuji dengan login admin.

VERSION: 2026-12-14 (Rekap RAB: aturan checklist)
DATE: 2026-12-14
CHANGED: Kolom Checklist per tahun dicentang hanya bila file RAB ada di Drive DAN nominal total kontrak sudah muncul. File ada tetapi nominal belum muncul: tidak dicentang, label "Menunggu cek". Tanpa file: tidak dicentang, label "Belum ada".
NOTES: Hanya perubahan web (rab-2627.js, versi berkas ?v=20261214-1), tanpa migrasi. Diuji dengan data contoh di Node; belum diuji di browser dengan login admin.

VERSION: 2026-12-10 (Pengajuan: kolom Keterangan untuk semua pilihan)
DATE: 2026-12-10
CHANGED: Kolom "Alasan putus kontrak" (Pengajuan & Transaksi) dan "Keterangan apabila putus kontrak" (Rekap RAB) menjadi "Keterangan"; kotak teks berlaku untuk semua pilihan keterangan perpanjangan dan isinya tidak terhapus saat pilihan diganti. Migrasi `20261210_marketing_renewals_keterangan_umum.sql`.
NOTES: Web di-push ke main. Migrasi dijalankan pemilik di SQL Editor 2026-12-10 (Success), sesudah push. Diuji lokal (PGlite dan render data contoh), belum diuji di produksi.

VERSION: 2026-12-02 (Rekap RAB: kolom keterangan apabila putus kontrak)
DATE: 2026-12-02
ADDED: Kolom "Keterangan apabila putus kontrak" di sebelah kanan Metode perpanjangan pada Rekap RAB 2026-2027 (hanya baca): menampilkan alasan yang diisi di Pengajuan & Transaksi untuk lokasi berketerangan Putus kontrak; lencana "Belum diisi" bila alasan kosong, "-" untuk lokasi lain.
NOTES: Hanya perubahan web, tanpa migrasi. Belum diuji di browser/HP dengan login asli.

VERSION: 2026-12-02 (Pengajuan: alasan putus kontrak)
DATE: 2026-12-02
ADDED: Kolom "Alasan putus kontrak" di Pengajuan & Transaksi: kotak teks (maks 500 karakter) muncul pada lokasi berketerangan Putus kontrak, bisa diisi PIC Korlap lokasi itu, akun berakses khusus, atau admin; tersimpan otomatis saat kotak ditinggalkan. Migrasi `20261202_marketing_renewals_alasan_putus.sql` (kolom `alasan_putus`, fungsi `marketing_set_alasan_putus`; berpindah ke keterangan lain mengosongkan alasan).
NOTES: Migrasi diterapkan ke produksi 2026-12-02 (kolom dan fungsi terverifikasi; anon tanpa izin eksekusi); web di-push ke main. Diuji di produksi dalam transaksi dibatalkan: 7/7 pemeriksaan sesuai (korlap, admin, staf lain ditolak, bukan putus ditolak, alasan terhapus saat ganti keterangan, >500 karakter ditolak, anon ditolak); jumlah baris tidak berubah. Tampilan belum diuji di browser/HP.

VERSION: 2026-12-02 (Rekap RAB 2026-2027 terbuka untuk semua akun aktif)
DATE: 2026-12-02
CHANGED: Menu Rekap RAB 2026-2027 tampil untuk semua akun aktif (admin dan lapangan); Edge Function tidak lagi menolak non-admin dengan 403. Admin melihat semua lokasi; staf melihat lokasi yang PIC-nya dia (dibatasi RLS dan pemetaan PIC).
NOTES: Edge Function BELUM di-deploy: sampai deploy, staf melihat menu tetapi server masih menjawab 403. Belum diuji login asli.

VERSION: 2026-12-01 (Pengajuan: kolom PIC Admin)
DATE: 2026-12-01
CHANGED: Tabel Pengajuan & Transaksi mendapat kolom PIC Admin di sebelah kiri Keterangan perpanjangan (di HP tampil di dalam kartu lokasi).
NOTES: Hanya perubahan web. Uji tampilan tiruan 29/29. Belum dicoba di situs aktif dengan login asli.

VERSION: 2026-12-01 (Baris Putus kontrak ditandai merah)
DATE: 2026-12-01
CHANGED: Di Rekap RAB 2026-2027 dan Pengajuan & Transaksi, baris berketerangan Putus kontrak berlatar merah muda dengan garis merah (di HP: kartu berbingkai merah).
NOTES: Hanya perubahan web. Uji tampilan tiruan 28/28. Belum dicoba di situs aktif dengan login asli.

VERSION: 2026-12-01 (Akses khusus Rekap RAB dan Pengajuan per akun)
DATE: 2026-12-01
ADDED: Kolom `marketing_members.akses_khusus_rab` (migrasi `20261201_marketing_renewals_akses_khusus.sql`): staf bertanda ini mendapat menu Rekap RAB dan Pengajuan & Transaksi, hanya untuk lokasi yang PIC Admin/Korlap-nya akun tersebut; tidak mendapat hak admin. Tanda hanya diisi lewat database.
NOTES: Diuji di database produksi dalam transaksi yang dibatalkan (9 pemeriksaan sesuai, termasuk tidak bisa memberi tanda ke diri sendiri). Uji tampilan tiruan 24/24, uji tiruan server 17/17. Migrasi diterapkan ke produksi, satu akun ditandai, uji akses diulang pada tabel produksi (9 sesuai, dibatalkan). Edge Function `marketing` v35; tanpa login ditolak (401). Belum diuji dengan login asli.

VERSION: 2026-12-01 (Pengajuan & Transaksi 2027 untuk PIC Korlap) - belum ditayangkan
DATE: 2026-12-01
ADDED: Submenu 6 Pengajuan & Transaksi: PIC Korlap mengisi Keterangan perpanjangan per lokasi (Perpanjangan kontrak / Putus kontrak / Perlu dikonfirmasi); bila perpanjangan muncul Metode perpanjangan (Mini kompetisi / Negosiasi / transaksi langsung). Tersimpan otomatis; admin melihat semua lokasi dan dapat menyaring per korlap. Tabel `marketing_renewals` dan fungsi `marketing_set_renewal` (migrasi `20261201_marketing_renewals.sql`); lokasi dengan beberapa korlap memakai satu status bersama.
CHANGED: Rekap RAB 2026-2027 hanya untuk akun berperan admin (tampilan dan Edge Function, 403 untuk staf), dengan dua kolom baru paling kanan: Keterangan perpanjangan dan Metode perpanjangan.
NOTES: Migrasi diterapkan ke produksi; aturan akses diuji ulang di tabel produksi dalam transaksi yang dibatalkan (13 pemeriksaan sesuai, tabel kosong). Edge Function `marketing` v34; permintaan tanpa login ditolak (401). Tampilan diuji di Chrome tanpa kepala dengan Supabase tiruan (18/18); uji tiruan server Rekap RAB 15/15. Belum dikonfirmasi: login asli korlap/admin, HP sungguhan, dan penolakan 403 untuk akun staf di server.

VERSION: 2026-12-01 (Rekap RAB: perbaikan preview file Excel)
DATE: 2026-12-01
FIXED: Preview file Excel/Google Sheet di Rekap RAB kini memakai tampilan Google Sheets (`/edit?rm=minimal`); pratinjau Drive (`/file/d/ID/preview`) gagal menampilkan `.xlsx`. PDF tetap lewat pratinjau Drive. Link dialog menjadi "Buka di tab baru".
NOTES: Diuji dengan satu file .xlsx asli di Chrome tanpa login, di dalam iframe halaman uji lokal: pratinjau Drive gagal, tampilan Sheets berhasil. Belum: login asli, HP, PDF. Akun dengan hak edit di Drive dapat mengubah file dari preview; batasi hak lewat pengaturan berbagi folder. Hanya perubahan web.

VERSION: 2026-12-01 (Rekap RAB: link folder dan preview Excel langsung dari Drive)
DATE: 2026-12-01
CHANGED: Aturan baru dari pengguna: web menampilkan isi folder Drive `DATA RAB 2026-2027` tanpa menunggu bot. Kolom Folder lokasi berisi link folder `RAB 2026`/`RAB 2027` per lokasi; Preview menampilkan file Excel (juga Google Sheet/PDF) di folder itu; file yang belum tercatat di sheet berlabel Menunggu cek. Hasil periksa dan total tetap dari sheet.
ADDED: Apps Script `rab2627-baca` memindai Drive terjadwal (tiap 10 menit, 06.00-20.00 WIB, dipasang lewat `pasangJadwal`), hasilnya disimpan di Script Properties; `doPost` hanya membaca simpanan. Script Property baru `RAB_FOLDER_ID`; izin di `apps-script/rab2627-baca/appsscript.json`. Pemindaian saat web dibuka tidak dipakai (79 detik, batas server 60 detik); kueri Drive gabungan `or` tidak dipakai (hanya menemukan 3 dari 548 folder).
FIXED: Teks biasa di kolom link sheet tidak lagi dihitung sebagai RAB; link `docs.google.com/spreadsheets/d/...` dikenali.
NOTES: Web app deployment @3: 548 folder, 2 file, sekitar 2,5 detik. Edge Function `marketing` v33; tanpa login ditolak (401). Kode server dijalankan lokal dengan data asli (baca saja): 274/274 client aktif mendapat link folder kedua tahun. Uji tiruan 16/16. Belum dikonfirmasi: login asli, preview Excel di browser, HP, dan jalannya jadwal otomatis. Tidak ada migrasi database.

VERSION: 2026-12-01 (Rekap RAB 2026-2027: baca spreadsheet lewat Apps Script + link folder RAB)
DATE: 2026-12-01

CHANGED: Edge Function `rab2627_data` membaca spreadsheet lewat web app Apps Script hanya-baca (`apps-script/rab2627-baca/Code.gs`), bukan kunci service account (pembuatan kunci diblokir kebijakan organisasi Google). Secret server: `RAB2627_SCRIPT_URL`, `RAB2627_SCRIPT_SECRET`. Tab STATUS BOT tidak dibaca, sehingga status "Perlu diperbaiki"/"Perlu dicek manual" dan link folder per lokasi belum tampil.
ADDED: Tulisan "RAB taruh disini" di halaman Rekap RAB. Link folder disimpan di secret `RAB2627_FOLDER_URL` (tidak ditulis di repo) dan hanya dikirim ke pengguna yang login (aksi `rab2627_folder`). Tidak ada migrasi database.
NOTES: Apps Script diuji langsung (kata sandi salah ditolak, data terbaca). Kode server diuji dengan database tiruan. Belum dikonfirmasi: tampilan data dan link lewat login asli serta HP; bot di VPS belum dipasang.

VERSION: belum dirilis (Halaman 5. Rekap RAB 2026-2027, branch fitur/rekap-rab-2026-2027)
DATE: 2026-11-30

ADDED: Sub halaman "5. Rekap RAB 2026-2027" di menu Client Aktif, hanya baca: data client dan PIC dari database portal; folder, preview, checklist (RAB sudah dibuat), status, dan perbandingan total kontrak dari spreadsheet yang diisi bot rekap-rab. Aksi Edge Function `rab2627_data` (admin semua client; staf hanya client yang PIC Admin-nya dia).
NOTES: BELUM LIVE. Belum deploy Edge Function dan belum ada secret `RAB2627_SHEET_ID` / `RAB2627_GOOGLE_SA`. Tidak ada migrasi database. Diuji sintaks dan browser dengan data tiruan; belum diuji login asli, koneksi Google, maupun tampilan HP. Link folder baru muncul setelah bot mencatat berkas di folder itu.

VERSION: 0.9.58 (Fix: Dashboard Workplan melebar penuh di monitor besar)
DATE: 2026-11-07

FIXED: Pemilik kirim screenshot kedua ("Terlalu Lebar 2.png") — bukan satu elemen lagi, tapi seluruh halaman Dashboard melebar penuh mengikuti lebar monitor. Akar masalahnya: `style.css` punya aturan `@media(min-width:761px){main{max-width:none}}` yang sengaja menghilangkan batas lebar `<main>` di layar besar (dipakai tab lain yang butuh tabel lebar), tapi ini ikut membuat seluruh Dashboard (title bar, filter, kartu statistik, tabel) merenggang jauh lebih lebar dari mockup di monitor besar (mis. 1920px).
NOTES: Murni CSS — `.wpd` (pembungkus seluruh konten Dashboard) diberi `max-width:1440px; margin:0 auto` supaya tetap ringkas/terkumpul berapa pun lebar layarnya, independen dari aturan `main` global. Ketemu juga kelemahan pada pratinjau pengujian sendiri: ada override `main{max-width:1480px}` yang sengaja saya tambahkan "demi kenyamanan" di harness, yang justru menutupi perilaku asli situs (`max-width:none`) — override itu dihapus dari harness supaya pengujian berikutnya mencerminkan kondisi nyata. Dicek di 1920px/1680px/1000px, semua rapi.

VERSION: 0.9.57 (Dashboard Workplan: tambah marketing baru "Mashudi")
DATE: 2026-11-07

ADDED: 26 rencana kunjungan marketing baru **Mashudi** (area Kab. Klaten, Kota Surakarta/Solo, Kab. Karanganyar, Kab. Wonogiri) ditambahkan ke tabel `marketing_workplan` — total jadi 159 baris (dari 133). Sumber: "Workplan Marketing Klaten-Wonogiri-Karanganyar-Solo 9-13 Nov 2026 (MASHUDI).xlsx" (sheet "Workplan Harian") di folder AREA MARKETING: 6 lokasi 23 Nov (Klaten), 4 lokasi 24 Nov (Solo), 6 lokasi 25 Nov (Solo), 6 lokasi 26 Nov (Karanganyar), 4 lokasi 27 Nov (Wonogiri). Sheet "Backup Lokasi" (opsi cadangan tanpa tanggal pasti) tidak ikut dimasukkan.
NOTES: Migrasi `20261107_marketing_workplan_mashudi.sql` sudah diterapkan & diverifikasi di produksi (159 baris total, 26 baris Mashudi sesuai). **Catatan penting**: ditemukan nama file dan sheet "Detail Paket" di berkas sumber yang sama menyebut tanggal 9-13 Nov 2026 (bukan 23-27 Nov) untuk lokasi/urutan yang identik persis — selisih tepat 14 hari, kemungkinan bug salin-tempel template. Pemilik dikonfirmasi dan memilih tetap pakai tanggal 23-27 Nov 2026 seperti tertulis di sheet "Workplan Harian". Tidak ada perubahan kode, cukup migrasi data (lihat 0.9.56).

VERSION: 0.9.56 (Dashboard Workplan: tambah marketing baru "Bayoe")
DATE: 2026-11-07

ADDED: 16 rencana kunjungan marketing baru **Bayoe** (area Kab. Semarang / Ungaran-Ambarawa) ditambahkan ke tabel `marketing_workplan` — total jadi 133 baris (dari 117). Sumber: "WhatsApp Image 2026-11-07 at 14.46.14 (BAYOE).jpeg" di folder AREA MARKETING. 19 baris KUA Kecamatan (Kementerian Agama) dan 1 baris "Cabang Dinas Pendidikan Wilayah I Jateng" di sumbernya **belum ada tanggal kunjungan**, jadi tidak ikut dimasukkan sesuai arahan pemilik — baru ditambahkan kalau tanggalnya sudah ditentukan. 16 baris yang dimasukkan diurutkan per tanggal (sumber aslinya urutan tanggalnya acak): 5 baris 11 Nov, 3 baris 12 Nov, 4 baris 13 Nov, 4 baris 16 Nov.
NOTES: Migrasi `20261107_marketing_workplan_bayoe.sql` sudah diterapkan & diverifikasi di produksi (133 baris total, 16 baris Bayoe sesuai). **Tidak ada perubahan kode** (`app.js`/`index.html`/`theme-ray.css`) — berkat migrasi 0.9.53 yang memindahkan data workplan ke Supabase, menambah marketing baru sekarang cukup migrasi data, Dashboard otomatis membacanya di pemuatan berikutnya tanpa perlu deploy ulang.

VERSION: 0.9.55 (Fix: dropdown Hasil masih kena aturan CSS global #workspace select)
DATE: 2026-11-07

FIXED: Perbaikan 0.9.54 ternyata belum cukup di situs aktif — pemilik kirim screenshot ("Terlalu lebar.png") menunjukkan kotak dropdown Hasil masih lebar & tinggi (~54px), bikin jarak antar baris tetap jauh. Akar masalahnya: ada aturan CSS `#workspace select { width:100%; height:54px; min-height:54px; }` (dipakai form-form lain di situs ini) yang pakai ID selector — spesifisitasnya MENGALAHKAN class biasa `.wpd-hasil-select` yang saya tulis di 0.9.51-0.9.54, jadi override saya (width:108px, height:22px) tidak pernah benar-benar jalan di situs produksi (lolos di pengujian saya karena pratinjau standalone tidak membungkus elemen di dalam `#workspace`, jadi aturan global itu tidak ikut aktif di sana). Sekarang semua aturan `.wpd-hasil-select` diberi prefix `#dashboard` supaya spesifisitasnya menang.
NOTES: Murni CSS (`theme-ray.css`). Pratinjau pengujian diperbaiki juga (sekarang membungkus section Dashboard di dalam `#workspace` seperti situs asli) supaya bug serupa ketahuan sebelum dikirim, bukan sesudah. Dicek ulang: kotak Hasil sekarang 108px x 22px, tinggi baris ~36px. Belum dicoba di situs aktif dengan login admin sungguhan.

VERSION: 0.9.54 (Dashboard Workplan: tabel dipadatkan sesuai mockup)
DATE: 2026-11-07

CHANGED: Kroscek ulang ke gambar mockup pemilik ("PT Ray Mitra Perkasa Marketing Dashboard.png") — tinggi baris tabel "Daftar Workplan & Laporan Kunjungan" jauh lebih besar (~75px) dari mockup (~30px) karena kolom Tanggal dan Area ikut melipat jadi 2 baris di kolom sempit. Warna & ketebalan teks sudah sesuai mockup (navy, normal), tidak diubah. Sekarang kolom No/Tanggal/Area/Marketing/Status/Aksi dibuat tidak melipat (satu baris), kolom Lokasi/Instansi tetap boleh melipat untuk nama lokasi yang panjang. Hasilnya baris jadi ~36px, mendekati kepadatan mockup.
NOTES: Murni CSS (`theme-ray.css`). Ketemu penyebab tersembunyi sekaligus diperbaiki: dropdown Hasil (0.9.51/0.9.52) ikut tertarik tinggi 54px oleh aturan CSS global `select{height:54px}` (dipakai form lain di situs ini) karena belum ada override `min-height` sendiri — sekarang `.wpd-hasil-select` punya `height`/`min-height:22px` eksplisit + diganti ke `appearance:none` dengan panah custom (SVG background-image) supaya ukurannya konsisten lintas browser. Dicek lewat pratinjau: tinggi baris terkonfirmasi turun dari 75px → 36px, tidak ada overflow baru di desktop/HP. Belum dicoba di situs aktif dengan login admin sungguhan.

VERSION: 0.9.53 (Dashboard Workplan: daftar rencana kunjungan dipindah ke Supabase)
DATE: 2026-11-07

CHANGED: Daftar 117 rencana kunjungan (tanggal/lokasi/area/marketing) sebelumnya ditulis statis di kode (`app.js`, konstanta `WORKPLAN_RAW`) — tidak bisa dibaca dari luar situs (mis. agen/alat monitoring pemilik yang perlu akses langsung ke database). Sekarang dipindah jadi tabel Supabase **`marketing_workplan`** (id 1-117, tanggal, lokasi, area, marketing) — Dashboard membacanya lewat query sekali saat pertama dibuka, bukan lagi tertanam di kode. Isi datanya sama persis dengan sebelumnya, cuma sumbernya pindah.
NOTES: Migrasi `20261107_marketing_workplan.sql` sudah diterapkan & diverifikasi di produksi — tabel/117 baris/RLS/policy (admin-only SELECT, sama pola dengan `marketing_workplan_hasil`) sesuai. Migrasi yang sama juga menambahkan **foreign key** dari `marketing_workplan_hasil.workplan_id` ke `marketing_workplan.id` (terverifikasi ada) supaya Hasil manual selalu merujuk baris yang benar-benar ada. **Belum ada form tambah/ubah/hapus rencana lewat Dashboard** (baca-saja) — kalau ada workplan baru, masih lewat migrasi/script langsung ke tabel, bukan lewat UI. `app.js` kehilangan ~130 baris data statis (konstanta `WORKPLAN_RAW` dihapus total, diganti `workplanBaseCache` yang dimuat dari `client.from('marketing_workplan')`). Diuji lewat pratinjau standalone dengan `client.from` tiruan, belum dicoba login admin sungguhan di situs aktif — tapi tabel & isinya sendiri sudah dipastikan benar langsung di database.

VERSION: 0.9.52 (Dashboard Workplan: dropdown Hasil diperkecil)
DATE: 2026-11-07

CHANGED: Kotak dropdown Hasil (0.9.51) terlalu lebar (min-width 128px) sehingga kolom Lokasi/Instansi ikut terdesak melebar. Diperkecil jadi 108px + padding/font lebih ringkas — dicek semua pilihan ("Proses Lanjut", "Tidak Lanjut", "Positif", "(Otomatis)") tetap muat penuh tanpa terpotong.
NOTES: Murni CSS (`theme-ray.css`, kelas `.wpd-hasil-select`). Belum dicoba di situs aktif dengan login admin sungguhan.

VERSION: 0.9.51 (Dashboard Workplan: Hasil Kunjungan bisa dipilih manual)
DATE: 2026-11-07

ADDED: Kolom "Hasil" di tabel "Daftar Workplan & Laporan Kunjungan" sekarang dropdown — admin bisa pilih manual **Positif / Proses Lanjut / Tidak Lanjut / (Otomatis)** per baris, tidak cuma mengandalkan pencocokan otomatis ke laporan Kunjungan Marketing (0.9.49) yang kadang tidak ketemu (nama tidak cocok, atau memang belum ada laporannya). Pilihan manual langsung memengaruhi Status (jadi "Selesai"), statistik, Rekap per Marketing, dan panel Detail Kunjungan (ditandai "(dipilih manual)"). Pilih "(Otomatis)" untuk menghapus pilihan manual dan kembali ke nilai otomatis/kosong.
NOTES: Tabel baru `marketing_workplan_hasil` (`workplan_id` int primary key, `hasil` text + check constraint, `updated_by`, `updated_at`) + fungsi `marketing_set_workplan_hasil(p_workplan_id, p_hasil)` (security definer, admin-only, `p_hasil` null = hapus baris) — migrasi `20261107_marketing_workplan_hasil.sql` sudah diterapkan & diverifikasi di produksi (tabel/RLS/policy/grant/fungsi sesuai, `anon` tidak dapat akses). RLS: `authenticated` hanya SELECT langsung (ditapis `marketing_is_admin()`), semua tulis lewat RPC. Frontend murni `app.js` (cache `workplanHasilCache` dimuat sekali saat Dashboard pertama dibuka) + `theme-ray.css` (`.wpd-hasil-select`, warna ikut nilai terpilih). Diuji lewat pratinjau dengan `client.rpc`/`client.from` tiruan — pilih/hapus hasil terkonfirmasi memanggil RPC dengan parameter benar dan UI (status, 6 kartu statistik, Rekap per Marketing, Detail Kunjungan) ikut update. **Belum dicoba lewat RPC sungguhan dengan login admin asli** (migrasi+grant sudah diverifikasi langsung di database, tapi alur klik-di-browser-sungguhan belum).

VERSION: 0.9.50 (Dashboard Workplan: kolom kanan mengambang saat scroll)
DATE: 2026-11-07

CHANGED: Tabel "Daftar Workplan & Laporan Kunjungan" (117 baris) jauh lebih panjang dari kolom kanan ("Rekap per Marketing" + "Detail Kunjungan") — kalau klik ikon mata pada baris yang jauh di bawah, harus scroll balik ke atas untuk lihat hasilnya di panel Detail. Sekarang kolom kanan "mengambang" (`position: sticky`, menempel 16px dari atas layar) selama scroll di layar lebar, jadi Detail Kunjungan langsung kelihatan update di tempat tanpa perlu scroll ke atas. Di layar sempit (≤1000px, tabel & kolom kanan sudah ditumpuk 1 kolom) perilaku dikembalikan normal (tidak mengambang).
NOTES: Murni CSS (`theme-ray.css`, kelas `.wpd-side`). Dicek lewat pratinjau: scroll dalam ke tabel lalu klik ikon mata baris yang masih terlihat (bukan baris pertama) — `window.scrollY` tidak berubah setelah klik, panel Detail update di tempat. Kolom kanan dibatasi tinggi maksimum layar + bisa scroll sendiri kalau isinya lebih tinggi dari layar pendek. Belum dicoba di situs aktif dengan login admin sungguhan.

VERSION: 0.9.49 (Dashboard Workplan: disambungkan ke data Kunjungan Marketing sungguhan)
DATE: 2026-11-07

CHANGED: Dashboard Workplan Marketing (0.9.45-0.9.48) sebelumnya 100% data statis (snapshot file Excel/PDF 7 Nov) — laporan yang staf input lewat menu Client Baru tidak pernah tersambung ke Dashboard (ditemukan pemilik: laporan Denis untuk "SEKRETARIAT DPRD (SEKWAN)" tidak muncul). Sekarang tiap baris rencana workplan dicocokkan otomatis ke laporan Kunjungan Marketing nyata (`marketing_visits`, dibaca dari cache `progressVisits`/`visitCache` yang sudah dimuat aplikasi) lewat nama lokasi + nama marketing yang dinormalisasi (huruf besar, tanda baca dibuang). Kalau cocok: Status otomatis **Selesai** (sebelumnya murni tebakan dari tanggal), dan **Hasil Kunjungan** terisi Positif/Proses/Tidak Lanjut — diambil dari `marketing_progress.stage` (deal/gagal/dst) kalau sudah ada, atau dari field "Status Marketing" di laporan (Deal/Negosiasi/Penawaran disampaikan/dst) kalau belum. Panel Detail Kunjungan menampilkan tanggal realisasi, status marketing, dan catatan asli dari laporannya. Dashboard ikut refresh otomatis tiap `loadVisits()`/`loadProgress()` jalan (mis. setelah staf simpan laporan baru saat admin sedang membuka Dashboard).
NOTES: Murni frontend (`app.js`) — tidak ada tabel/migrasi baru, baca cache yang sudah dimuat aplikasi (tidak ada query Supabase tambahan). **Keterbatasan**: pencocokan nama tidak fuzzy — kalau nama lokasi di laporan beda jauh dari nama di workplan (typo/singkatan), tidak otomatis ketemu, baris tetap "Terjadwal". `progressVisits` dibatasi 500 baris terbaru (admin-wide) jadi laporan sangat lama bisa tidak ikut tercakup. Diuji lewat simulasi logic (Node) dan pratinjau standalone dengan data tiruan meniru kasus nyata Denis/SEKRETARIAT DPRD — hasil cocok (Status Selesai, Hasil Proses, catatan laporan tampil benar). Belum dicoba di situs aktif dengan login admin sungguhan.

VERSION: 0.9.48 (Dashboard Workplan: kotak dropdown terpisah untuk teks + panah)
DATE: 2026-11-07

CHANGED: Setelah 0.9.47 (kotak chip luar per filter), pemilik masih merasa bagian teks nilai ("Semua Marketing" dkk) dan tanda panah bawahnya belum cukup jelas sebagai tombol dropdown. Sekarang tiap filter (termasuk "Periode Kunjungan") punya **kotak kedua** khusus membungkus teks nilai + panah — kotak putih dengan border, berubah biru saat disorot/fokus — terpisah dari kotak chip ikon+label di luarnya. Area panah sepenuhnya di atas elemen `<select>` sehingga ikut bisa diklik (dicek lewat `elementFromPoint`, bukan cuma asumsi).
NOTES: Markup select dibungkus `<span class="wpd-select-box">` baru di `index.html`; styling di `theme-ray.css` (chevron lama yang nempel ke `.wpd-filter`/`.wpd-period` diganti, dipindah ke kotak baru ini). Tidak ada perubahan JS/data. Dicek lewat pratinjau standalone (desktop & HP, termasuk tes klik tepat di titik panah), tidak ada overflow baru. Belum dicoba di situs aktif dengan login admin sungguhan.

VERSION: 0.9.47 (Dashboard Workplan: kotak penanda dropdown filter)
DATE: 2026-11-07

CHANGED: 4 filter Dashboard Workplan Marketing (Marketing, Area/Lokasi, Status Kunjungan, Hasil Kunjungan) sebelumnya tidak ada kotak/border sama sekali (0.9.45/0.9.46), jadi rancu apakah bisa diklik atau tidak (ditemukan pemilik dari screenshot "Kartu.png"). Sekarang tiap filter punya kotak dengan border + latar abu-abu muda, berubah biru saat disorot/fokus, dan tanda panah bawah di kanan sebagai penanda dropdown — "Periode Kunjungan" di kanan atas juga dapat tanda panah yang sama.
NOTES: Murni CSS (`theme-ray.css`), tidak ada perubahan HTML/JS/data. Dicek lewat pratinjau standalone (desktop & HP), tidak ada overflow baru. Belum dicoba di situs aktif dengan login admin sungguhan.

VERSION: 0.9.46 (Dashboard Workplan: sembunyikan hero/pencarian AI/menu utama)
DATE: 2026-11-07

CHANGED: Saat tab **Dashboard** (khusus admin) aktif, bagian hero biru "Aktivitas Marketing & Klien", kotak "Asisten Marketing" (cari dengan AI), dan baris menu utama (Client Aktif, Client Baru, Target & Penawaran, dst) kini otomatis disembunyikan — sebelumnya tetap tampil di atas Dashboard Workplan Marketing (0.9.45), menumpuk dengan title bar Dashboard sendiri. Ketiganya muncul kembali normal begitu pindah ke menu lain, di desktop maupun HP.
NOTES: Murni frontend (`app.js`, fungsi `activateTab`), tidak ada migrasi/Edge Function. Belum dicoba di situs aktif dengan login admin sungguhan.

VERSION: 0.9.45 (Dashboard diganti total: Dashboard Workplan Marketing)
DATE: 2026-11-07

CHANGED: Menu "Dashboard" (khusus admin) diganti total dari 9 kartu ringkasan operasional (0.9.43/0.9.44 dkk) menjadi **Dashboard Workplan Marketing** sesuai mockup gambar pemilik ("PT Ray Mitra Perkasa Marketing Dashboard.png"): title bar + Periode Kunjungan, 4 filter (Marketing/Area/Status Kunjungan/Hasil Kunjungan) + Reset Filter, 6 kartu statistik, tabel "Daftar Workplan & Laporan Kunjungan", panel "Rekap per Marketing", panel "Detail Kunjungan" (klik ikon mata per baris).
NOTES: Murni frontend (`index.html` + `app.js` + `theme-ray.css`), tidak ada migrasi/Edge Function. Data tabel **statis** (bukan dari Supabase) — 117 baris digabung dari 4 dari 6 file workplan marketing staf di `AREA MARKETING` (Denis, Asmono, Ihsan, Rendi; Dodik & Moel tidak ikut karena file mereka bukan jadwal kunjungan bertanggal). Status Selesai/Terjadwal dihitung otomatis dari tanggal hari ini; Hasil Kunjungan seragam "-" karena sumber asli belum mencatat hasil sungguhan. 9 kartu Dashboard lama dihapus seluruhnya (bukan dipindah). Diuji lewat pratinjau standalone (screenshot desktop & HP, 2 bug CSS ditemukan & diperbaiki — span ikon filter melebar, overflow horizontal di HP); belum dicoba di situs aktif dengan login admin sungguhan.

VERSION: 0.9.44 (Fix: Rekap Penawaran Klien Baru salah hitung PIC)
DATE: 2026-10-30

FIXED: Kartu "Rekap Penawaran per PIC Lapangan" (0.9.43) untuk Klien Baru salah mencari pemilik laporan lewat cache `progressVisits` (dibatasi 500 kunjungan terbaru) — kalau barisnya tidak ada/terpotong di cache itu, PIC-nya jatuh ke bucket "(tidak diketahui)" alih-alih staf aslinya, sehingga banyak PIC yang sebenarnya input laporan di menu Client Baru malah tidak kelihatan terpisah. Tabel `marketing_progress` sebenarnya sudah punya kolom `owner_id` sendiri di setiap baris — sekarang dipakai langsung, tidak lewat cache lain.
NOTES: Murni frontend (`app.js`), tidak ada migrasi/Edge Function.

VERSION: 0.9.43 (Dashboard: kartu Rekap Penawaran per PIC Lapangan)
DATE: 2026-10-30

ADDED: Kartu baru "Rekap Penawaran per PIC Lapangan" di menu Dashboard (khusus admin), dipisah dua kelompok. **Klien Lama** (data Monitoring & Tindaklanjut): dikelompokkan per PIC Korlap asli (`korlap_raw`), kode gabungan seperti "DDK BROWN" tetap dipecah ke masing-masing PIC — kolom Berjalan/Disetujui/Tidak lanjut/Total. **Klien Baru** (data Progress): tahap ini belum punya field PIC Korlap karena prospek belum jadi client aktif, jadi dikelompokkan per staf yang mencatat kunjungan/progres-nya (ditandai jelas di tampilan detail agar tidak disalahartikan sebagai PIC Korlap sungguhan) — kolom Berjalan/Deal/Gagal/Total. Overview tampil ringkas (jumlah PIC/staf + total berjalan), tabel lengkap di "Lihat detail".
NOTES: Murni frontend (`app.js`, `index.html`), tidak ada migrasi/Edge Function. Belum dicoba manusia dengan akun admin sungguhan.

VERSION: 0.9.42 (Acuan PPH: opsi baru "Tidak ada PPH")
DATE: 2026-10-23

ADDED: Dropdown "Acuan PPH" di "Input RAB Fix" dapat opsi baru **"Tidak ada PPH"** — pilih ini kalau RAB memang tidak ada potongan PPH sama sekali (misal RAB Excel sumbernya tidak menghitung PPH). PPH (Rp) langsung jadi kosong/0, dan otomatis hilang dari perhitungan Biaya Per Orang Per Bulan — tidak perlu lagi akal-akalan kosongkan manual field PPH (meski cara manual itu, lihat 0.9.41, tetap jalan dan tidak ketimpa).

VERSION: 0.9.41 (Fix: Management Fee/PPN/PPH/Biaya Per Orang yang dikosongkan manual tidak lagi ketimpa otomatis)
DATE: 2026-10-23

FIXED: Kalau admin mengosongkan/menyesuaikan manual salah satu field Management Fee (Rp), PPN, PPH, atau Biaya Per Orang Per Bulan (misal disamakan ke RAB Excel sumber yang rumusnya beda/rusak — lihat kasus RAB ATR/BPN Kendal), nilai itu dulu bisa KETIMPA lagi otomatis begitu admin mengedit field lain yang tidak terkait (Gaji, Seragam, dst), karena Management Fee/Pajak dihitung ulang dari banyak field sekaligus. Sekarang field yang sudah disentuh manual dikunci — tidak ikut dihitung ulang sampai: (1) field itu dikosongkan total lagi (balik ke mode otomatis), atau (2) Acuan/Persentase field itu sendiri diganti (artinya admin memang minta dihitung ulang). RAB yang dibuka untuk diedit otomatis dianggap "manual" dulu untuk ke-4 field ini (supaya nilai tersimpan tidak berubah sendiri saat admin cuma mau edit bagian lain); RAB baru tetap full otomatis dari awal.
Murni frontend (`app.js`, `RAB_MANUAL_OVERRIDE_FIELDS`/`rabManualOverrides`), tidak ada perubahan data/migrasi. Diuji lewat simulasi: PPH dikosongkan manual tetap 0 walau Seragam Kerja diedit, balik otomatis setelah field dikosongkan atau Acuan PPH diganti.

VERSION: 0.9.40 (Rekapitulasi RAB: kolom Biaya Total Kontrak dihilangkan)
DATE: 2026-10-23

CHANGED: Kolom **"Biaya Total Kontrak"** dihilangkan dari tabel "2. Rekapitulasi RAB" dan "Unduh Excel" — kolom ini sisa dari RAB lama sebelum 0.9.32 (sebelum ada "Biaya Per Orang Per Bulan"/"Biaya Total Personil"), sudah tidak ada field isiannya lagi di form "1. Input RAB Fix" sejak saat itu. Fungsi `rabJabatanFieldText` (dipakai khusus kolom ini) ikut dihapus karena sudah tidak terpakai. Murni frontend (`app.js`), data lama (kalau ada) tidak dihapus, cuma tidak ditampilkan lagi.

VERSION: 0.9.39 (Fix: ganti filter Rekapitulasi RAB tidak lagi reset scroll tabel ke kiri)
DATE: 2026-10-23

FIXED: Ganti dropdown "Tampilkan rincian sebagai" (atau ketik di kotak Cari nama) selalu bikin tabel "2. Rekapitulasi RAB" balik ke-scroll paling kiri, padahal admin biasanya sedang melihat kolom di sebelah kanan (Management Fee/Pajak/Biaya Akhir). Sekarang posisi geser horizontal tabel disimpan sebelum render ulang dan dipasang lagi ke tabel baru, jadi bagian yang sedang dilihat tetap di tempatnya.

VERSION: 0.9.38 (Fix: filter "Tampilkan rincian sebagai" sekarang ikut mengalikan Management Fee/PPN/PPH)
DATE: 2026-10-23

FIXED: Filter "Tampilkan rincian sebagai" (0.9.37) belum mengalikan Management Fee (Rp), PPN, dan PPH — padahal basis ketiganya ikut membesar kalau Komponen Gaji/BPJS/Fasilitas/Peningkatan membesar (ketiganya dihitung per-orang, sama seperti komponen lain). Sekarang ketiganya ikut dikalikan di mode "Biaya Total Personil Per Bulan/Per Tahun". Management Fee **(%)** (persentase), Biaya Total Kontrak, Nilai Kontrak, dan 3 kolom Biaya Akhir tetap TIDAK dikalikan (sudah angka total seluruh RAB).
Diverifikasi ke RAB PT HSG Material Indonesia mode "Per Tahun": Management Fee Rp64.046.004, PPN Rp9.876.504, PPH Rp1.280.928 — selisih ≤9 rupiah dari file sumber asli (Rp64.046.013/9.876.461/1.280.920), murni pembulatan bertahap.

VERSION: 0.9.37 (Rekapitulasi RAB: filter "Tampilkan rincian sebagai" — per orang / total personil bulan / tahun)
DATE: 2026-10-23

ADDED: Tabel "2. Rekapitulasi RAB" dapat dropdown baru **"Tampilkan rincian sebagai"** di sebelah kotak "Cari nama", dengan 3 pilihan: **Biaya Per Orang Per Bulan (×1)** (default, tampilan lama), **Biaya Total Personil Per Bulan (× Jumlah Anggota)**, **Biaya Total Personil Per Tahun (× Jumlah Anggota × Durasi Kontrak)**. Filter ini mengalikan kolom **Komponen Gaji** (Gaji Pokok, THR, Kompensasi UUCK, Lembur, Tunjangan Jabatan, Tunjangan Tambahan), **Komponen BPJS** (Acuan Nilai BPJS, JKK, JKM, JHT, JP, BPJS Kesehatan), **Fasilitas Kerja** (Seragam Kerja, Peralatan Kerja), dan **Peningkatan Kemampuan** (Pelatihan dan Supervisi, Pembinaan dan Monitoring) sesuai Jumlah Anggota &amp; Durasi Kontrak baris Jabatan itu. Management Fee (%/Rp), PPN, PPH, Biaya Total Kontrak, Nilai Kontrak, dan 3 kolom Biaya Akhir (Biaya Per Orang/Total Personil Bulan/Tahun) TIDAK ikut dikalikan — tetap tampil apa adanya di semua mode filter. Berlaku juga di "Unduh Excel" (ikut mode filter yang sedang dipilih saat tombol diklik).
Diverifikasi ke RAB PT HSG Material Indonesia: mode "Biaya Total Personil Per Tahun" menghasilkan Gaji Pokok Rp395.075.208 — persis sama dengan kolom "JUMLAH 11 SDM/12 BULAN" di file RAB sumber aslinya.

VERSION: 0.9.36 (Rekapitulasi RAB: 3 kolom Biaya Akhir dipindah ke paling belakang, sebelum Nilai Kontrak)
DATE: 2026-10-23

CHANGED: Tabel "2. Rekapitulasi RAB" dan "Unduh Excel" — kolom **Biaya Per Orang Per Bulan, Biaya Total Personil Per Bulan, Biaya Total Personil Per Tahun** dipindah dari posisi semula (tepat setelah BPJS Kesehatan) ke **paling belakang, tepat sebelum kolom Nilai Kontrak** (setelah Biaya Total Kontrak). Urutan kolom lain tidak berubah. Murni urutan tampilan (`app.js`, konstanta baru `RAB_JABATAN_COLUMNS_FINAL` dipisah dari `RAB_JABATAN_COLUMNS_PART2`), tidak ada perubahan data/rumus.

VERSION: 0.9.35 (Fix: basis Management Fee "Total" ikut BPJS + PPH ditambah bukan dikurangi)
DATE: 2026-10-23

FIXED: Dicocokkan langsung ke file sumber asli "RAB PT HSG MATERIAL INDONESIA.xlsx" (sheet KEAMANAN) — ketemu 2 rumus yang salah di 0.9.33-0.9.34, keduanya bikin "Biaya Per Orang Per Bulan" otomatis lebih kecil dari seharusnya:
1. Acuan Management Fee **"Total"** seharusnya basisnya Komponen Gaji + **BPJS** + Fasilitas Kerja + Peningkatan Kemampuan — sebelumnya BPJS tidak ikut dihitung (basisnya cuma Gaji+Fasilitas+Peningkatan), jadi Management Fee (Rp) selalu lebih kecil dari seharusnya.
2. "Biaya Per Orang Per Bulan" = Komponen Gaji + BPJS + Fasilitas Kerja + Peningkatan Kemampuan + Management Fee (Rp) + PPN (Rp) **+ PPH (Rp)** — PPH ternyata ditambah (sama seperti PPN), BUKAN dikurangi seperti di 0.9.34.
Diverifikasi persis ke contoh RAB PT HSG Material Indonesia (Jabatan Anggota, 11 orang): hasil Rp4.613.032/orang/bulan, sama persis dengan file RAB aslinya (sebelumnya rumus di kode cuma menghasilkan Rp4.043.309–4.553.536, kurang Rp59.496-569.723/orang/bulan).

VERSION: 0.9.34 (Fix: Biaya Per Orang Per Bulan otomatis sekarang termasuk Management Fee + PPN − PPH)
DATE: 2026-10-23

FIXED: Rumus otomatis "Biaya Per Orang Per Bulan" dari 0.9.33 ternyata hasilnya lebih kecil dari seharusnya — sengaja TIDAK memasukkan Management Fee/PPN/PPH, padahal field ini dimaksud sebagai **tarif akhir per orang yang ditagih ke klien**, jadi 3 komponen itu memang harus ikut. Sekarang rumusnya jadi: Komponen Gaji + BPJS + Fasilitas Kerja + Peningkatan Kemampuan + **Management Fee (Rp) + PPN (Rp) − PPH (Rp)** (PPH dipotong/minus — beda dari PPN yang jadi beban tambahan ke klien). Fee/PPN/PPH yang dipakai sudah nilai per-orang (bukan dikali Jumlah Anggota), diambil langsung dari field hasil `recomputeRabFeesPajak()`.

VERSION: 0.9.33 (Fix: Biaya Per Orang Per Bulan otomatis + Acuan Pajak "Fasilitas Kerja + Management Fee")
DATE: 2026-10-23

ADDED: Dropdown **Acuan PPN** dan **Acuan PPH** di "Input RAB Fix" dapat opsi baru **"Fasilitas Kerja + Management Fee"** (basisnya cuma Fasilitas Kerja + Management Fee, tanpa Peningkatan Kemampuan/Komponen Gaji) — sebelumnya cuma ada 2 opsi per dropdown.
FIXED: Bug "Biaya Total Personil Per Bulan" &amp; "Per Tahun" (di "Biaya Akhir") tidak muncul — akar masalahnya, field "Biaya Per Orang Per Bulan" (0.9.32) sama sekali tidak punya rumus otomatis, jadi kalau admin belum mengisinya manual, kedua total itu ikut kosong karena hasil perkaliannya nol. Sekarang "Biaya Per Orang Per Bulan" **otomatis dijumlah** dari Komponen Gaji (Gaji Pokok+THR+UUCK+Lembur+Tunjangan Jabatan+Tunjangan Tambahan) + BPJS (JKK/JKM/JHT/JP/Kesehatan) + Fasilitas Kerja + Peningkatan Kemampuan (komponen "Luar RAB" dianggap 0, konsisten dengan aturan Management Fee/Pajak) — tidak termasuk Management Fee/PPN/PPH. Tetap bisa diedit manual kalau admin mau override.
Fungsi dasar (`gajiGroup`/`fasilitasGroup`/`peningkatanGroup`) yang sebelumnya cuma dipakai Management Fee/Pajak kini diekstrak ke `rabBiayaGroups()` di `app.js` supaya dipakai bareng oleh fungsi baru `recomputeRabTotalOrang()` — satu sumber rumus, tidak dobel logika.

VERSION: 0.9.32 (Rincian RAB: 1 RAB = 1 Jabatan lagi + Management Fee/PPN/PPH otomatis + Biaya Total Personil)
DATE: 2026-10-23

CHANGED (BESAR): Struktur "Komponen Gaji &amp; BPJS per Jabatan" (3 kolom Jabatan 1/2/3, sejak 0.9.17-0.9.20) **dikembalikan jadi 1 Jabatan per RAB** (field flat biasa, bukan grid 3 kolom). Kalau 1 klien butuh beberapa Jabatan (Anggota+Danru+Chief), diinput sebagai **beberapa RAB terpisah** (submit form beberapa kali) — Rekapitulasi RAB sudah otomatis menampilkan RAB terpisah itu apa adanya (fitur "RAB diinput satu-satu" yang sudah ada sejak awal). RAB lama yang masih punya beberapa baris Jabatan tetap terbaca & tertampil normal di Rekapitulasi RAB (cuma Jabatan pertama yang termuat kalau RAB itu dibuka untuk diedit).
ADDED: **Management Fee, PPN, PPH sekarang 3 kolom** — kolom tengah jadi dropdown **Acuan** (basis perhitungan), kolom Rupiah **otomatis terhitung** dari persentase × Acuan terpilih (komponen yang ditandai "Luar RAB" dianggap 0 di basis, tapi inputnya tetap ada di form), tetap bisa diedit manual kalau perlu. Acuan Management Fee: Total (Gaji+Fasilitas+Peningkatan Kemampuan) / Komponen Gaji saja / Gaji Pokok saja. Acuan PPN: Fasilitas+Peningkatan Kemampuan+Management Fee / Management Fee saja. Acuan PPH: Total sampai Management Fee / Management Fee saja. PPH dipindah ke baris sendiri di bawah PPN (sebelumnya sebaris).
ADDED: Baris "Lokasi Pembayaran + Jadwal Pembayaran + Dibayarkan Bulan" (THR/UUCK/Seragam/Peralatan) dirapikan jadi **1 baris 3 kolom** (sebelumnya 2 baris terpisah, baris Bulan kadang tersembunyi di bawah). Baris tanpa dropdown (Pelatihan, Pembinaan) dibuat 1 baris penuh sendiri-sendiri (sebelumnya sebaris berdua).
CHANGED: "Biaya Akhir" — "Biaya Total Kontrak" (3 kolom Jabatan) diganti jadi **"Biaya Per Orang Per Bulan"** (1 kolom) + 2 kotak baru **"Biaya Total Personil Per Bulan"** (otomatis = Biaya Per Orang × Jumlah Anggota) dan **"Biaya Total Personil Per Tahun / Sesuai Durasi Kontrak"** (otomatis dikali jumlah bulan dari Durasi Kontrak, default 12 bulan). Kedua kolom baru ini otomatis muncul juga di Rekapitulasi RAB &amp; Excel (kolom `RAB_JABATAN_COLUMNS_PART2`), tanpa kode render tambahan.
Data tetap di kolom `rincian` jsonb (field flat, kompatibel dengan format RAB lama sebelum 0.9.17) — tidak ada migrasi database baru.

VERSION: 0.9.31 (Rekapitulasi RAB: kolom No & Nama Lokasi dikunci/sticky saat geser ke kanan)
DATE: 2026-10-23

ADDED: Tabel "2. Rekapitulasi RAB" sekarang punya **kolom No dan Nama Lokasi yang dikunci (sticky)** di sisi kiri — saat tabel digeser ke kanan (banyak kolom Rincian RAB di layar sempit), 2 kolom ini tetap kelihatan supaya admin tidak kehilangan konteks baris mana milik klien yang mana. Kelas CSS baru `.rab-sticky-cols` di `style.css` (`position:sticky`, lebar kolom No dikunci 44px supaya offset kolom Nama Lokasi konsisten), warna latar kolom sticky ikut menyesuaikan baris selang-seling (`.rab-row-alt`) dari 0.9.28. Cuma diterapkan di Rekapitulasi RAB (belum di tabel lain) — murni visual, tidak ada perubahan data.

VERSION: 0.9.30 (Item Tambahan diganti nama jadi Tunjangan Tambahan + dipindah ke bawah Tunjangan Jabatan)
DATE: 2026-10-23

CHANGED: Field "Item Tambahan (Keterangan)" dan "Item Tambahan (Nominal) (Rp)" di "Komponen Gaji per Jabatan" diganti nama jadi **"Tunjangan Tambahan (Keterangan)"** dan **"Tunjangan Tambahan (Nominal) (Rp)"**, dan posisinya dipindah ke tepat di bawah "Tunjangan Jabatan (Rp)" — sebelumnya di paling bawah grup (setelah Total Biaya Per Orang Per Bulan). Tabel "2. Rekapitulasi RAB" (kolom + export Excel) ikut disesuaikan urutannya: Bagian Kerja → ... → Tunjangan Jabatan → **Tunjangan Tambahan (Keterangan/Nominal)** → Acuan Nilai BPJS → ... → Total Biaya Per Orang Per Bulan.
Kunci data internal (`item_tambahan_keterangan`, `item_tambahan_nominal`) TIDAK berubah — murni rename label + urutan tampilan, data RAB lama tetap terbaca normal tanpa perlu diisi ulang. `RAB_JABATAN_COLUMNS` dipecah jadi `RAB_JABATAN_COLUMNS_PART1` (Bagian Kerja...Tunjangan Jabatan) dan `_PART2` (Acuan BPJS...Total per Orang per Bulan) di `app.js` supaya Tunjangan Tambahan bisa disisipkan di antaranya.

VERSION: 0.9.29 (Submenu Input RAB Fix: kotak Tambah RAB dipindah ke atas)
DATE: 2026-10-23

CHANGED: Di submenu "1. Input RAB Fix", urutan 2 kotak ditukar — kotak **"Tambah RAB"** (form isian) sekarang di ATAS, kotak **"Daftar RAB Final"** (daftar/riwayat RAB yang sudah diinput) dipindah ke BAWAH. Sebelumnya urutannya kebalik sehingga admin harus scroll ke bawah melewati daftar riwayat RAB dulu setiap kali mau input RAB baru. Murni urutan tampilan di `index.html` (2 blok `<div class="card">` ditukar posisi) — tidak ada perubahan logika atau data.

VERSION: 0.9.28 (Warna selang-seling per klien di Rekapitulasi RAB & Pembayaran Diluar RAB)
DATE: 2026-10-23

ADDED: Tabel "2. Rekapitulasi RAB" dan "3. Pembayaran Diluar RAB" sekarang punya **warna baris selang-seling per klien** (hijau muda / putih bergantian) — semua baris milik 1 Nama Lokasi yang sama (termasuk baris pecahan per Jabatan) mendapat warna yang sama, lalu begitu Nama Lokasi berganti ke klien berikutnya warnanya ikut berganti, supaya batas antar-klien gampang dikenali tanpa perlu baca ulang kolom Nama Lokasi tiap baris. Kelas CSS baru `.rab-row-alt` (warna `#e4f5e6`) di `style.css`, logika pengelompokan lewat fungsi `rabAltRowFlags()` di `app.js`. Tidak mengubah data atau Excel export — murni visual di tabel layar.

VERSION: 0.9.27 (Revisi 0.9.25: Seragam/Peralatan/Pelatihan/Pembinaan TETAP tampil di tiap baris Jabatan)
DATE: 2026-10-23

CHANGED: Cakupan dedup kolom level-RAB di 0.9.25 dipersempit — pemilik minta Seragam Kerja, Peralatan Kerja, Pelatihan &amp; Supervisi, Pembinaan &amp; Monitoring tetap tampil di SETIAP baris pecahan Jabatan (tidak disembunyikan jadi "—"), beda dengan Management Fee/PPN/PPH/Nilai Kontrak/Biaya Total Kontrak yang tetap cuma tampil di baris pertama. Ditandai lewat konstanta baru `RAB_RINCIAN_DEDUP_KEYS` (cuma `management_fee_persen`, `management_fee_rupiah`, `ppn_ps23`, `pph`) — kolom RAB_RINCIAN_COLUMNS lain di luar set ini sekarang selalu tampil normal apa pun nilai `isFirst`-nya. Berlaku di tabel di layar maupun sheet Excel. Murni frontend (`app.js`), tidak ada migrasi baru.

VERSION: 0.9.26 (Fix: sheet Excel Rekapitulasi RAB tampilkan "0" bukan kosong di baris non-pertama)
DATE: 2026-10-23

FIXED: Bug di `exportRabRecapSummary` (0.9.25) — di sheet Excel "Rekapitulasi RAB", baris selain baris pertama tiap klien (hasil pecah per Jabatan) seharusnya kosong untuk kolom level-RAB (Seragam Kerja, Peralatan Kerja, Pelatihan &amp; Supervisi, Pembinaan &amp; Monitoring, Management Fee (Rp), PPN, PPH, Nilai Kontrak), tapi kodenya salah ketik sehingga malah terisi angka **0** di baris-baris itu (cuma "Management Fee (%)" yang benar-benar kosong). Di tabel di layar tidak kena bug ini (sudah benar tampil "—" sejak 0.9.25). Sekarang disamakan — kosong di Excel juga.

VERSION: 0.9.25 (Rekapitulasi RAB: kolom level-RAB — Nilai Kontrak, Management Fee, PPN/PPH, dst — cuma tampil sekali per klien)
DATE: 2026-10-23

FIXED: Sejak baris Rekapitulasi RAB dipecah per Jabatan (0.9.21), kolom yang memang 1 nilai untuk SELURUH RAB (bukan per Jabatan) — Nilai Kontrak, Seragam Kerja, Peralatan Kerja, Pelatihan & Supervisi, Pembinaan & Monitoring, Management Fee (%/Rp), PPN Ps 23, PPH — ikut dicetak berulang di tiap baris pecahan, padahal 1 nilai itu memang sudah mewakili semua Jabatan (misal Management Fee diisi 1x untuk RAB yang punya 3 Jabatan). Sekarang kolom-kolom itu cuma tampil di baris pertama tiap klien (baris sisanya "—"), persis seperti "Biaya Total Kontrak" yang sudah benar dari awal.
Berlaku di tabel di layar maupun sheet "Rekapitulasi RAB" di Excel. **Hanya** berlaku untuk baris pecahan dalam 1 RAB yang sama — kalau 1 klien punya beberapa RAB *terpisah* (diinput satu-satu, bukan lewat beberapa baris Jabatan dalam 1 RAB), semua RAB itu tetap tampil normal dengan nilainya masing-masing walau nama lokasinya sama. Murni frontend (`app.js`), tidak ada migrasi baru.

VERSION: 0.9.24 (Pembayaran Diluar RAB: pecah per Jabatan + kolom Jumlah Personil/Nilai per Orang/Total)
DATE: 2026-10-23

CHANGED: Tabel "3. Pembayaran Diluar RAB" (dan sheet ke-2 "Unduh Excel" di Rekapitulasi RAB) diubah total — THR & Kompensasi UUCK (nilainya per orang per baris Jabatan) sekarang **dipecah jadi 1 baris per Jabatan** (Anggota/Danru/Chief masing-masing baris sendiri, Nama Lokasi diulang di tiap baris, sama seperti Rekapitulasi RAB), bukan 1 baris gabungan lagi seperti 0.9.22-0.9.23.
CHANGED: Kolom "Nominal (Rp)" diganti jadi 3 kolom terpisah: **Jabatan** (Anggota/Danru/Chief), **Jumlah Personil**, **Nilai per Orang (Rp)**, lalu **Total (Rp)** (= Nilai per Orang × Jumlah Personil) — sebelumnya cuma 1 kolom "Nominal" yang sudah dijumlah, tidak kelihatan rincian per Jabatan-nya. Kolom "Berapa Kali Pembayaran" dan "Dibayarkan Bulan" tetap sama seperti sebelumnya.
Seragam Kerja & Peralatan Kerja (nilai flat per RAB, bukan per orang) tetap 1 baris seperti sebelumnya — kolom Jabatan/Jumlah Personil/Nilai per Orang dikosongkan ("—"), cuma Total yang terisi. Murni frontend (`app.js`), tidak ada migrasi baru.

VERSION: 0.9.23 (Fix: Nominal THR/UUCK di Pembayaran Diluar RAB belum dikali Jumlah Anggota)
DATE: 2026-10-23

FIXED: Kolom "Nominal (Rp)" baru di "3. Pembayaran Diluar RAB" (0.9.22) salah hitung — THR & Kompensasi UUCK cuma dijumlah per baris Jabatan tanpa dikali Jumlah Anggota baris itu, padahal nilainya disimpan **per orang**. Pemilik lapor: 11 Anggota + 4 Danru + 1 Chief tapi nominal yang tampil kecil sekali. Sekarang tiap baris Jabatan dikali Jumlah Anggota-nya dulu sebelum dijumlah semua baris (THR Anggota × 11 + THR Danru × 4 + THR Chief × 1), persis cara perhitungan yang diminta pemilik. Seragam Kerja & Peralatan Kerja tidak kena dampak (disimpan 1 angka flat per RAB, bukan per orang).

VERSION: 0.9.22 (Pembayaran Diluar RAB: tampilkan Nominal + sheet terpisah di Excel)
DATE: 2026-10-23

ADDED: Tabel "3. Pembayaran Diluar RAB" sekarang punya kolom **"Nominal (Rp)"** — sebelumnya cuma menampilkan Nama Lokasi/Jenis/Berapa Kali Pembayaran/Dibayarkan Bulan tanpa besaran angkanya sama sekali. Nominal THR & Kompensasi UUCK dijumlah dari semua baris Jabatan (nilainya disimpan per Jabatan di `jabatan_rows`); Seragam Kerja & Peralatan Kerja dibaca langsung dari `rincian` (nilai RAB-level).
ADDED: Tombol "Unduh Excel" di submenu "2. Rekapitulasi RAB" sekarang menghasilkan file dengan **2 sheet** — "Rekapitulasi RAB" (seperti sebelumnya) dan sheet baru "Pembayaran Diluar RAB" (No/Nama Lokasi/Jenis/Nominal/Berapa Kali Pembayaran/Dibayarkan Bulan), bukan digabung jadi 1 sheet. Sheet kedua ini kosong (cuma header) kalau tidak ada komponen yang ditandai "Luar RAB" sama sekali.
Murni frontend (`app.js`), tidak ada migrasi baru — datanya sama persis dengan yang sudah tersimpan di kolom `rincian` (termasuk `jabatan_rows`) sejak fitur "Luar RAB" & "beberapa baris Jabatan" ditambahkan sebelumnya.

VERSION: 0.9.21 (Rekapitulasi RAB: pecah baris per Jabatan, bukan digabung dalam 1 sel)
DATE: 2026-10-23

CHANGED: Tabel "2. Rekapitulasi RAB" (khusus admin) dan "Unduh Excel" — RAB dengan lebih dari 1 baris Jabatan (misal Anggota+Danru+Chief dalam 1 kontrak) sekarang dipecah jadi **beberapa baris/`<tr>` terpisah** (1 baris per Jabatan), nama lokasi/klien diulang sama di tiap baris. Ini mengganti perilaku sejak 0.9.17 yang menggabungkan nilai semua jabatan ke dalam 1 sel dengan label "Jabatan: nilai · Jabatan: nilai" (misal "Anggota: Rp2.698.273 · Danru: Rp2.968.100 · Chief: Rp3.200.000") — sekarang kolom Jumlah Anggota/Gaji Pokok/THR/Kompensasi UUCK/Lembur/Tunjangan Jabatan/Acuan BPJS/JKK/JKM/JHT/JP/BPJS Kesehatan/Total Biaya Per Orang Per Bulan/Item Tambahan tampil polos per baris, nama Jabatan cukup disebut sekali di kolom Jabatan.
CHANGED: "Biaya Total Kontrak" (dijumlah dari semua baris Jabatan) cuma diisi di baris pertama tiap klien — baris sisanya dikosongkan ("—" di tabel, kosong di Excel) — supaya tidak terlihat seperti nilai kontrak ganda/triple saat 1 klien jadi beberapa baris. Kolom lain yang memang level-RAB, bukan per-Jabatan (Durasi Kontrak, Seragam Kerja, Peralatan Kerja, Management Fee, PPN, PPH, Nilai Kontrak, Preview, Download), tetap berulang sama di tiap baris seperti biasa.
RAB dengan cuma 1 baris Jabatan (kasus paling umum) tampilannya tidak berubah sama sekali. Data tetap di `rincian.jabatan_rows` (jsonb) — tidak ada migrasi database baru, murni perubahan render di `app.js` (tabel di layar maupun file Excel).
FIXED (23 Okt, hari yang sama): Lupa naikkan versi cache-bust `app.js?v=...` di `index.html` — walau `app.js` sudah terpush, browser/CDN masih menyajikan versi lama lewat URL yang sama (pemilik lapor tampilan belum berubah). Dinaikkan dari `20261022-5` ke `20261023-1`.

VERSION: 0.9.20 (Jabatan 1/2/3 jadi tabel 3 kolom tetap, bukan kartu dinamis)
DATE: 2026-10-22

CHANGED: Tata letak "Komponen Gaji &amp; BPJS per Jabatan" diubah total — bukan lagi kotak dinamis (tombol "+ Tambah Jabatan"/"Hapus baris") yang ditumpuk/berjejer, tapi **tabel 3 kolom tetap** (Jabatan 1/Jabatan 2/Jabatan 3) persis gaya form yang sudah ada: 1 label field (Gaji Pokok, THR, Acuan BPJS, dst) lalu 3 kotak isian sejajar di sampingnya. Kolom yang tidak dipakai (RAB cuma 1-2 jabatan) dibiarkan kosong saja — tidak perlu tombol hapus. BPJS (Acuan + JKK/JKM/JHT/JP/Kesehatan) ikut format 3-kolom yang sama, dan Acuan BPJS tiap kolom otomatis menghitung ulang 5 persentase BPJS di kolom itu saja.
CHANGED: "Biaya Total Kontrak" juga 3 kolom (1 per Jabatan), diposisikan di paling bawah form (setelah bagian Pajak) seperti sebelum ada baris Jabatan. Aturan jumlahnya tidak berubah dari 0.9.19: kalau cuma 1 kolom diisi, nilai itu jadi total kontrak keseluruhan RAB; kalau lebih dari 1 kolom diisi, semuanya dijumlah.
Data tetap di `rincian.jabatan_rows` (jsonb) — tidak ada migrasi database baru; kolom yang tidak diisi tidak ikut tersimpan ke array.

VERSION: 0.9.19 (Baris Jabatan berjejer + Biaya Total Kontrak per Jabatan + tampilan diperlebar)
DATE: 2026-10-22

CHANGED: Baris Jabatan di "Komponen Gaji, BPJS & Biaya Akhir per Jabatan" (submenu 1. Input RAB Fix) sekarang **tampil berjejer bersebelahan** (grid responsif, otomatis 3 kolom kalau ada 3 baris jabatan dan layar cukup lebar, menyempit ke 1 kolom di HP) — sebelumnya tersusun ke bawah satu-satu.
ADDED: "Biaya Total Kontrak" (sebelumnya 1 nilai untuk seluruh RAB) ikut dipindah jadi isian per baris Jabatan, konsisten dengan Acuan BPJS dan Total Biaya Per Orang Per Bulan. **Aturan pengisian**: kalau cuma 1 baris yang diisi Biaya Total Kontrak-nya, nilai itu otomatis jadi total biaya kontrak untuk keseluruhan RAB (dipakai kalau admin cuma mau isi 1 angka total seperti biasa); kalau lebih dari 1 baris diisi, semuanya **dijumlah** jadi total kontrak keseluruhan. Ditampilkan di Rekapitulasi RAB &amp; Excel sebagai kolom "Biaya Total Kontrak" (1 angka, bukan rincian per jabatan, karena memang maksudnya 1 total untuk seluruh RAB).
CHANGED: Lebar tampilan situs diperlebar dari 1180px ke 1480px (`main`, `header`) supaya baris-baris Jabatan yang berjejer tidak sempit.
Data tetap di `rincian.jabatan_rows` (jsonb) — tidak ada migrasi database baru.

VERSION: 0.9.18 (Acuan BPJS & Total Biaya Per Orang Per Bulan ikut per Jabatan)
DATE: 2026-10-22

CHANGED: "Acuan Nilai BPJS" (+ JKK/JKM/JHT/JP/BPJS Kesehatan yang otomatis terhitung dari situ) dan "Total Biaya Per Orang Per Bulan" **dipindah jadi isian per baris Jabatan** (sebelumnya 1 nilai untuk seluruh RAB di 0.9.17, padahal nilainya memang beda per Anggota/Danru/Chief). Tiap baris Jabatan kini punya Acuan BPJS sendiri — mengisinya otomatis menghitung ulang JKK/JKM/JHT/JP/Kesehatan untuk baris itu saja (tetap bisa diedit manual seperti sebelumnya). "Biaya Total Kontrak" tetap 1 nilai untuk seluruh RAB (bukan per jabatan), karena itu akumulasi seluruh kontrak.
CHANGED: Tabel "2. Rekapitulasi RAB" dan "Unduh Excel" — kolom Acuan Nilai BPJS/JKK/JKM/JHT/JP/BPJS Kesehatan/Total Biaya Per Orang Per Bulan ikut pola yang sama seperti kolom per-jabatan lain: RAB 1 jabatan tampil polos seperti sebelumnya, RAB multi-jabatan menggabungkan nilai per baris (misal `Anggota: Rp6.476 · Chief: Rp7.123`).
Data tetap di `rincian.jabatan_rows` (jsonb) — tidak ada migrasi database baru.

VERSION: 0.9.17 (Komponen Gaji: beberapa baris Jabatan per RAB)
DATE: 2026-10-22

CHANGED: 1 RAB sekarang bisa punya **lebih dari satu jabatan sekaligus** (misal Anggota + Danru + Chief dalam 1 kontrak yang sama) — bukan cuma 1 jabatan per RAB seperti sebelumnya. Di "Komponen Gaji" (submenu 1. Input RAB Fix), field Bagian Kerja/Jabatan/Jumlah Anggota/Gaji Pokok/THR/Kompensasi UUCK/Lembur/Tunjangan Jabatan/Item Tambahan sekarang jadi **baris yang bisa ditambah** (tombol "+ Tambah Jabatan") — tiap baris punya nilainya sendiri-sendiri. Jadwal & Lokasi Pembayaran THR/UUCK tetap 1 set untuk seluruh RAB (bukan per jabatan), karena itu kebijakan perusahaan, bukan per posisi.
CHANGED: Tabel "2. Rekapitulasi RAB" dan "Unduh Excel" (khusus admin) — kolom Bagian Kerja/Jabatan/Jumlah Anggota/Gaji Pokok/THR/Kompensasi UUCK/Lembur/Tunjangan Jabatan/Item Tambahan (Keterangan+Nominal) **tetap kolom yang sama persis seperti sebelumnya, tidak bertambah**. Kalau RAB itu cuma 1 jabatan (kasus paling umum), tampilannya **tidak berubah sama sekali** — tetap angka polos seperti biasa. Kalau RAB itu punya beberapa jabatan, sel kolom tersebut menggabungkan semua baris, misal `Anggota: Rp2.698.273 · Danru: Rp2.968.100 · Chief: Rp3.200.000`.
Data tersimpan di kolom `rincian` (jsonb) yang sudah ada sebagai array baru `jabatan_rows` — tidak ada migrasi database baru. RAB lama (format sebelumnya, field datar) tetap terbaca otomatis (dianggap 1 baris jabatan) tanpa perlu diisi ulang.

VERSION: 0.9.16 (Komponen Gaji: Item Tambahan Keterangan + Nominal)
DATE: 2026-10-22

ADDED: Di "Komponen Gaji" (submenu 1. Input RAB Fix), bawah field "Tunjangan Jabatan" sekarang ada 2 field baru "Item Tambahan (Keterangan)" (teks bebas, opsional) dan "Item Tambahan (Nominal) (Rp)" — untuk komponen gaji dengan penamaan di luar standar RAB yang ingin admin catat manual per RAB (misal "Uang Transport"). Tersimpan di kolom `rincian` (jsonb) yang sudah ada — tidak ada migrasi database baru. Tabel "2. Rekapitulasi RAB" (khusus admin) dan file hasil "Unduh Excel" otomatis mendapat 2 kolom baru "Item Tambahan (Keterangan)" dan "Item Tambahan (Nominal)"; kalau keterangan tidak diisi untuk RAB itu, kolom Keterangan tampil teks "Item Kosong".

VERSION: 0.9.15 (Rincian RAB: jadwal & lokasi pembayaran THR/UUCK/Seragam/Peralatan + submenu Pembayaran Diluar RAB)
DATE: 2026-10-21

ADDED: Di "Rincian RAB" (submenu 1. Input RAB Fix), 4 komponen — Tunjangan Hari Raya, Kompensasi UUCK, Seragam Kerja, Peralatan Kerja — masing-masing sekarang punya 2 menu baru di bawah kolom Rupiah-nya: "Lokasi Pembayaran" (Dalam RAB / Luar RAB) dan "Jadwal Pembayaran" (Sesuai termin per bulan / Dibayar sekali / Dibayar 2x). Kalau jadwal dipilih "Dibayar sekali" atau "Dibayar 2x", muncul 1 atau 2 menu "Dibayarkan Bulan ke-" (Januari s.d. Desember). Layout Komponen Gaji & Komponen Fasilitas Kerja diubah dari 2 kolom jadi 1 kolom per baris supaya menu-menu baru ini tidak sempit.
ADDED: Submenu baru "3. Pembayaran Diluar RAB" di menu Rekap RAB (khusus admin) — tabel No/Nama Lokasi/Jenis yang Dibayarkan Diluar RAB/Berapa Kali Pembayaran/Dibayarkan Bulan, diambil otomatis dari komponen yang ditandai "Luar RAB" pada Input RAB Fix.
CHANGED: Di "2. Rekapitulasi RAB" (tabel & Unduh Excel, khusus admin), kolom THR/Kompensasi UUCK/Seragam Kerja/Peralatan Kerja tidak lagi menampilkan nilai Rupiah kalau komponen itu ditandai "Luar RAB" — datanya sudah dipindah ke submenu "3. Pembayaran Diluar RAB" supaya tidak tercatat dua kali. Field lain pada baris yang sama tetap tampil seperti biasa.

Data lokasi/jadwal/bulan pembayaran disimpan di kolom `rincian` (jsonb) yang sudah ada — tidak ada migrasi database baru.

VERSION: 0.9.14 (Rincian RAB: Bagian Kerja, Jabatan, Tunjangan Jabatan + label komponen dipercantik)
DATE: 2026-10-21

ADDED: Di form "Tambah RAB" (submenu 1. Input RAB Fix), bawah field "Link Spreadsheet" sekarang ada 2 menu dropdown baru: "Bagian Kerja" (Keamanan/Kebersihan/Pramubakti-Administrasi/Pengemudi) dan "Jabatan" (Anggota/Danru/Chief/Supervisor). Di bagian "Komponen Gaji" ditambah 1 kolom isian baru "Tunjangan Jabatan (Rp)". Ketiga field baru ini tersimpan di kolom `rincian` (jsonb) yang sudah ada — tidak ada migrasi database baru — dan otomatis ikut tampil di tabel "2. Rekapitulasi RAB" (khusus admin) serta ikut ke file Excel hasil "Unduh Excel".
CHANGED: Tulisan label tiap komponen di "Rincian RAB" (Komponen Gaji, Komponen BPJS, Komponen Fasilitas Kerja, Peningkatan Kemampuan, Biaya Pengelolaan, Pajak, Biaya Akhir) dibuat lebih besar, tebal, dan berwarna biru, dengan garis pemisah biru di atas tiap label supaya lebih mudah dipindai saat mengisi form panjang ini. Class CSS global `.eyebrow` yang dipakai di tab-tab lain tidak berubah (dibuat class baru `.rab-component-label` khusus bagian ini).

VERSION: 0.9.13 (Excel Rekapitulasi RAB: Management Fee tampil %)
DATE: 2026-10-20

FIXED: Kolom "Management Fee (%)" di file Excel hasil unduhan submenu Rekapitulasi RAB sekarang tampil dengan tanda % langsung di belakang nilai (contoh "10%"), sebelumnya cuma angka polos ("10") sehingga ambigu dengan kolom Rupiah lain. Field input di form "Rincian RAB" tidak diubah (tetap seperti semula, tanpa % otomatis saat mengetik).

VERSION: 0.9.12 (Rekapitulasi RAB: kolom Rincian lengkap + unduh Excel)
DATE: 2026-10-20

CHANGED: Tabel "2. Rekapitulasi RAB" — khusus akun **admin**, kolom diperluas: No, Nama lokasi, Durasi kontrak, lalu SEMUA kolom Rincian RAB berurutan (Jumlah Anggota s.d. Biaya Total Kontrak), baru Nilai kontrak di paling akhir, lalu Preview dan Download. Akun staf biasa tetap melihat versi sederhana seperti sebelumnya (No/Nama/Durasi/Nilai/Preview/Download) — kolom Rincian tidak ditampilkan karena tetap data margin internal (tidak ada perubahan database/akses; sumber datanya sudah di-mask oleh VIEW `marketing_rab_recap_view` yang dibuat untuk fitur 0.9.10).
ADDED: Tombol "Unduh Excel" di submenu Rekapitulasi RAB — selalu mengekspor SEMUA data (tidak terpengaruh kotak pencarian), pakai pustaka SheetJS yang sudah ada di repo (`vendor/xlsx-0.18.5.full.min.js`, sama seperti ekspor Database Client Aktif). Admin dapat kolom lengkap (termasuk link Spreadsheet sebagai pengganti tombol Preview/Download yang tidak relevan di Excel); staf dapat versi sederhana.

VERSION: 0.9.11 (5 kolom BPJS di Rincian RAB bisa diedit manual)
DATE: 2026-10-20

CHANGED: 5 kolom paket BPJS (JKK/JKM/JHT/JP/BPJS Kesehatan) di "Rincian RAB" tetap otomatis terisi begitu "Acuan Nilai BPJS" diisi, tapi sekarang tidak lagi `readonly` — admin bisa klik dan mengubah nilainya sendiri kalau perlu. Catatan: mengisi ulang "Acuan Nilai BPJS" akan menghitung ulang dan menimpa nilai yang sudah diedit manual di 5 kolom itu.

VERSION: 0.9.10 (Rincian RAB: breakdown gaji/BPJS/fee/pajak, admin-only)
DATE: 2026-10-20

ADDED: Bagian baru "Rincian RAB" di bawah form "Tambah RAB" (submenu 1. Input RAB Fix), tombol Simpan dipindah ke paling bawah setelah bagian ini. Berisi: Jumlah Anggota; Komponen Gaji (Gaji Pokok, THR, Kompensasi UUCK, Lembur); Komponen BPJS (Acuan Nilai BPJS + JKK/JKM/JHT/JP/BPJS Kesehatan — 5 kolom ini **otomatis** terisi = Acuan × persentase masing-masing (0.24%/0.30%/3.70%/2.00%/4.00%), tidak bisa diketik manual); Komponen Fasilitas Kerja (Seragam, Peralatan); Peningkatan Kemampuan (Pelatihan dan Supervisi, Pembinaan dan Monitoring); Biaya Pengelolaan (Management Fee % dan Rp, keduanya diisi manual — tidak saling mengalikan otomatis sesuai arahan pemilik); Pajak (PPN Ps 23 11%, PPH 2%, manual); Biaya Akhir (Total Biaya Per Orang Per Bulan, Biaya Total Kontrak, manual, tidak terhubung otomatis ke field "Nilai kontrak" di atasnya). Semua field Rupiah diformat otomatis pakai titik ribuan (kecuali Management Fee % dan Jumlah Anggota).

**Akses dibatasi admin-only** (data margin/harga internal) — disimpan 1 kolom `rincian` (jsonb) di `marketing_rab_recap`, dibaca lewat VIEW baru `marketing_rab_recap_view` yang mengosongkan (null) kolom `rincian` untuk akun bukan admin; staf biasa tetap bisa baca Nama/Link/Catatan/Durasi/Nilai kontrak seperti sebelumnya di submenu "2. Rekapitulasi RAB" (tidak menampilkan Rincian RAB). Grant SELECT langsung ke tabel asli dicabut dari role `authenticated`, diganti grant SELECT ke VIEW saja. Migrasi `20261020_marketing_rab_recap_rincian.sql`; logika masking (membership + admin check) sudah diuji lewat query simulasi 3 identitas (admin/staf/orang luar) sebelum diterapkan — staf dapat baris tapi `rincian` null, orang luar (bukan anggota tim aktif) 0 baris, admin dapat `rincian` lengkap.

VERSION: 0.9.9 (fix: Foto Kunjungan Marketing tidak bisa pilih dari galeri)
DATE: 2026-10-20

FIXED: Field "Foto kunjungan" di submenu Kunjungan Marketing (`#visit-photo`, index.html) dan field "Foto" di baris bukti Transaksi Pengeluaran (`data-tx-photo`, app.js) punya atribut `capture="environment"` yang di kebanyakan browser Android memaksa langsung buka kamera, menyembunyikan opsi pilih dari galeri — padahal hint text di kedua field sudah bilang "Ambil dengan kamera HP atau pilih dari galeri". Dihapus atributnya supaya sama seperti field "Foto kunjungan" di Kunjungan PIC (`#pic-visit-photo`) yang sudah benar sejak awal. `app.js?v=` dinaikkan ke `20261020-5` supaya staf dapat versi baru (bukan cache lama).

VERSION: 0.9.8 (Durasi kontrak RAB jadi dropdown)
DATE: 2026-10-20

CHANGED: Field "Durasi kontrak" di submenu "1. Input RAB Fix" diubah dari teks bebas jadi dropdown pilihan tetap (1 bulan s.d. 12 bulan), supaya nilainya seragam dan tampilannya konsisten di tabel "2. Rekapitulasi RAB". Tidak ada perubahan database — kolom `durasi_kontrak` tetap `text` bebas di skema, cuma dibatasi lewat pilihan di form.

VERSION: 0.9.7 (submenu baru: Rekapitulasi RAB)
DATE: 2026-10-20

ADDED: Menu "Rekap RAB" dipecah jadi 2 submenu. **1. Input RAB Fix** — form admin yang sudah ada (Nama, Link Spreadsheet, Catatan), ditambah 2 field baru: Durasi kontrak (teks bebas) dan Nilai kontrak (Rp, diformat otomatis pakai titik ribuan). **2. Rekapitulasi RAB** (baru) — tabel read-only untuk semua staf aktif: No, Nama lokasi, Durasi kontrak, Nilai kontrak, tombol Preview (buka Spreadsheet di tab baru), tombol Download (export PDF langsung dari link Google Sheets, pola yang sama dipakai Rekap Surat Penawaran). Daftar diurutkan alfabetik nama; kolom cari gabungan dropdown + ketik bebas (`datalist`, dibagi dengan submenu 1). Migrasi `20261020_marketing_rab_recap_kontrak.sql` menambah kolom `durasi_kontrak`/`nilai_kontrak` ke `marketing_rab_recap` (opsional, default kosong/0 — entri lama tidak perlu diisi ulang) dan memperbarui RPC `marketing_save_rab_recap` untuk memvalidasi & menyimpan keduanya. Migrasi sudah diterapkan & diverifikasi di produksi (kolom ada, RPC ter-update, 0 baris terdampak karena default kosong/0). Belum dicoba manusia; lihat `docs/02-STATUS-PROGRES.md` § D4.

FIXED: Fix 0.9.5 (crash Simpan Kunjungan Marketing) sempat tidak kerasa di browser staf karena commit sebelumnya lupa menaikkan query version `app.js?v=...` di `index.html` — browser tetap memakai `app.js` versi lama dari cache HTTP walau isi filenya sudah berubah di server. Dinaikkan ke `?v=20261020-3`. Staf yang masih kena error lama perlu refresh/reload penuh (bukan cuma buka ulang tab) agar dapat `app.js` versi baru.

VERSION: 0.9.5 (fix: Kunjungan Marketing Tahap 1 gagal tersimpan sejak 10 Okt)
DATE: 2026-10-20

FIXED (bug kritis, berdampak ke semua akun sejak commit 58600ab, 10 Okt 2026): Simpan Tahap 1 di form Kunjungan Marketing selalu gagal dengan error `Cannot read properties of null (reading 'value')` sebelum sempat mengirim data ke server, akibat tabrakan nama class CSS `visit-service` antara baris "Bagian kerja yang dioutsourcingkan" (Kunjungan Marketing) dan baris foto bukti di menu Pengeluaran Marketing — `resetExpenseForm()` jalan otomatis saat halaman dimuat (app.js:1190) dan membuat elemen `.visit-service` tanpa field `[data-service-name]`/`[data-service-count]`, lalu `visitPayload()`/validasi Tahap 2 mencari `.visit-service` ke SELURUH dokumen (`document.querySelectorAll`), bukan dibatasi ke form Kunjungan Marketing, sehingga ikut membaca elemen asing itu dan crash. Diperbaiki dengan membatasi query ke `#visit-services .visit-service` (app.js:304, app.js:1009). Laporan user yang gagal tersimpan sebelum fix ini (data terisi lengkap tapi error saat klik "Simpan tahap 1") perlu diinput ulang manual karena tidak pernah masuk database.

ADDED: Submenu baru "4. Progres Penawaran Ulang" di grup Client Aktif — daftar client aktif yang punya PIC Admin, dengan centang manual "Sudah dibuatkan penawaran" per client (independen dari tahap Monitoring & Tindaklanjut yang sudah ada), plus ringkasan jumlah & persentase di bawah tabel. **Setiap akun, termasuk yang role-nya admin, hanya melihat dan bisa mencentang client yang PIC Admin-nya akun itu sendiri** (tidak ada pengecualian "admin lihat semua" di submenu ini). Tabel baru `marketing_client_repitch` (RLS: baca hanya PIC Admin pemilik client atau admin) + RPC `marketing_set_client_repitch` (security definer, boleh dicentang oleh PIC Admin pemilik client atau admin sistem, bukan lewat RLS insert/update tabel). Migrasi `20261020_marketing_client_repitch.sql` sudah diterapkan ke produksi dan diverifikasi (tabel ada, RLS aktif, 1 policy SELECT, fungsi ada dengan security definer, grant `authenticated` hanya SELECT di tabel + EXECUTE di fungsi, 0 baris awal).
ADDED: Kartu dashboard admin baru "Progres Penawaran Ulang" (di atas "Monitoring & Tindaklanjut") — satu-satunya tempat yang merekap SEMUA PIC Admin sekaligus: tabel per PIC Admin (nama, jumlah surat penawaran dibuat, total client PIC-nya) + total keseluruhan dan persentase progres. Tombol "Lihat detail →" menampilkan daftar lengkap per client dan statusnya.
FIXED: Percobaan pertama submenu 4 sempat memakai aturan "admin sistem lihat semua client" seperti menu 1-3 lainnya — dikoreksi pemilik (akun admin DINI melihat semua client, seharusnya hanya client PIC Admin-nya sendiri) sebelum dipakai. Logika `isAdmin()` dihapus dari filter submenu; rekap lintas-admin hanya ada di kartu Dashboard.

VERSION: 0.9.3 (folder klien per akun untuk RAB & Surat Pengantar)
DATE: 2026-10-20

CHANGED (workflow n8n, bukan kode frontend): Workflow aktif "Raykerja Marketing - Generator Penawaran Web" (`R7kXoTLBk8X0d4cy`) kini membuat/memakai **subfolder per klien** di dalam folder Drive tiap akun staf, bukan menaruh RAB dan Surat Pengantar langsung di root folder akun — sebelumnya semua klien tercampur jadi satu di sana. Node baru `Resolve Folder Client` (Execute Workflow) memanggil sub-workflow baru "Raykerja Marketing - Resolve Folder Client" yang cari-atau-buat folder klien; 2 node pemindahan file memakai folder hasil resolve dengan fallback ke folder akun lama bila gagal. Lihat `n8n/README.md` § "Folder klien per akun" untuk detail teknis (Shared Drive, mode Execute Workflow, dsb).
ADDED (migrasi data satu kali, bukan skema): File RAB/Surat Pengantar lama yang sudah tercampur di 31 folder akun dirapikan ke subfolder per klien yang sama (±125 grup klien dipindah, ~50 file duplikat RAB/Surat untuk klien yang sama ikut terselesaikan lewat beberapa kali re-run; 177 file lain seperti riset target/riwayat kunjungan/backup/gambar dibiarkan tidak disentuh). Dilakukan lewat workflow n8n sementara (dibuat, dipakai, dihapus lagi) yang menggunakan kredensial Google Drive yang sama dengan workflow produksi — tidak memakai service-account/kunci JSON baru.

VERSION: 0.9.2 (koreksi harga Seragam sesuai Excel pemilik)
DATE: 2026-10-16

CHANGED (data, bukan kode): 8 harga di kategori "Seragam" (Database → Harga Seragam) dikoreksi agar sesuai acuan file "DAFTRAR HARGA SERAGAM.xlsx" pemilik — ROMPI BIASA (Rp175.000→Rp120.000), ROMPI TEBAL JALA (Rp225.000→Rp245.000), SEPATU PDH DOOF (Rp195.000→Rp205.000), SEPATU PDH HANDYMAN (Rp310.000→Rp315.000), TOPI PDL JALA (Rp35.000→Rp40.000), TOPI PET SAPTAM + EMBLEM (Rp50.000→Rp70.000), SEPATU PDH DENAWARI (Rp305.000→Rp310.000), SEPATU SECWAN PDH SUS (Rp230.000→Rp245.000). Diterapkan lewat migrasi `20261016_perbaikan_harga_seragam_excel.sql` (scripts/apply_migration.py) setelah dry-run transaksi dibatalkan; harga lama tersimpan di `harga_jual_lama`, tiap perubahan tercatat di `marketing_client_changes`. Kategori "Peralatan" TIDAK disentuh — belum ada file Excel acuan untuk peralatan. Item "SEPATU SECWAN PDLSUS" (Rp230.000) tidak punya padanan di Excel, dibiarkan apa adanya.

VERSION: 0.9.1 (detail Dashboard: Client Aktif tanpa batas, Kunjungan & Monitoring lebih lengkap)
DATE: 2026-10-15

CHANGED: Detail "Client Aktif" di Dashboard — daftar "Belum ada tanggal kontrak" tidak lagi dibatasi 30, tampil semua.
CHANGED: Detail "Kunjungan" di Dashboard — tiap baris kini menampilkan nama lokasi (client/perusahaan), tanggal kunjungan, dan PIC yang mengunjungi (staf RMP); ditambah expander `<details>` "Lihat info lengkap" (PIC klien, kontak, status, follow up, catatan) tanpa pindah halaman.
CHANGED: Detail "Monitoring & Tindaklanjut" di Dashboard — tabel menambahkan kolom PIC Lapangan (Korlap) dan PIC Admin per client.

VERSION: 0.9.0 (menu Dashboard, khusus admin)
DATE: 2026-10-15

ADDED: Menu "Dashboard" baru di posisi paling atas menu utama (desktop & drawer HP), hanya terlihat untuk admin. 8 kartu ringkasan (gaya kotak statistik yang sudah ada di web): Client Aktif, Kunjungan (PIC & Marketing), Monitoring & Tindaklanjut, Progress Client Baru, Target & Penawaran, Database Harga & Rekap RAB, Pengeluaran Bulan Ini, Tim & Akun. Sebagian besar membaca cache yang sudah termuat menu lain; Monitoring, Pengeluaran bulan ini, dan Database Harga diambil ulang lewat tombol "Muat ulang". Tidak ada migrasi/Edge Function baru — murni frontend (index.html + app.js), draf pertama untuk direview pemilik, belum dicoba manusia dengan akun admin sungguhan.
CHANGED: Percobaan pertama "Lihat →" (pindah ke menu/tab lain + tombol kembali global) diganti total — pemilik minta tampilan tetap di dalam Dashboard, bukan diarahkan ke halaman form yang sudah ada. Sekarang tiap kartu punya tombol "Lihat detail →" yang menampilkan tabel/daftar bersih read-only di dalam panel Dashboard itu sendiri (toggle `#dashboard-overview`/`#dashboard-detail`, fungsi `showDashboardDetail`/`showDashboardOverview`), dengan tombol "← Kembali ke ringkasan" untuk balik ke 8 kartu. Isi tiap detail fokus ke yang perlu perhatian (kontrak segera berakhir, follow up terlewat, lead/penawaran tertunda, dll), bukan dump semua baris data.

VERSION: 0.8.9 (akun AZZAHRA DEMO dihapus total; 11 staf dinaikkan jadi admin)
DATE: 2026-10-15

REMOVED (data, bukan kode): Akun "AZZAHRA DEMO" (akun seed yang sama dipakai membuat 5 client demo 0.8.8) dihapus total beserta 5 riset target, 5 lead, 5 sales visit, 5 penawaran, 5 pengeluaran, 1 alias PIC korlap, dan 1 baris pemakaian AI miliknya — semua bertanda [DEMO], dibuat batch 10 Okt. Dihapus lewat Management API (auth.users + 7 tabel terkait, urutan sesuai foreign key), bukan migrasi.
CHANGED (data, bukan kode): 11 akun staf dinaikkan jadi admin atas permintaan pemilik: ADI PUTRA KRISTIAWAN, AZZAHRA ANDHIRA PUTRI, DINI SAFFANAH, KARINA AYU WARDANI, KHANIFA KUSUMA APRILIANA, KHOTIJATUL MASTUROH, KHUSNAENI HITA, LAILA JANNATUN NA'IM, M. MUTOHAR, NIKEN, YAYA. Total sekarang 15 admin, 17 staf. Tidak ada fitur ubah role di UI — diterapkan langsung lewat Management API.

VERSION: 0.8.8 (riset target tidak lagi tampilkan client aktif; bersih data demo)
DATE: 2026-10-15

FIXED: Hasil "Cari Target" kadang menampilkan nama yang sebenarnya sudah jadi client aktif (kerjasama berjalan). Edge Function marketing kini menyaring targets dari n8n: nama target dinormalisasi (huruf kecil, buang tanda baca) lalu dibandingkan ke SEMUA nama client berstatus aktif (bukan hanya satu wilayah) — cocok (sama atau salah satu bagian dari yang lain, minimal 6 karakter) berarti tidak disimpan sebagai lead baru. Belum menangkap kasus AI menulis nama sangat berbeda dari singkatan di database (butuh fuzzy matching lebih lanjut bila masih ada yang lolos).
CHANGED: Edge Function marketing v25 (fungsi normalizeClientName + penyaringan di handler callback research).
REMOVED (data, bukan kode): 5 client demo (source_no 9001-9005, "[DEMO] ...") beserta PIC Visit, Monitoring/offer, dan event terkait — satu batch seed data 10 Okt yang ikut kehitung sebagai "client aktif" dan berisiko muncul di penyaringan riset target. Dihapus lewat Management API (transaksi, bukan scripts/apply_migration.py karena ini hapus data bukan migrasi skema).

VERSION: 0.8.7 (input multi-transaksi Pengeluaran; lampiran nota di PDF)
DATE: 2026-10-15

ADDED: Form "Pengeluaran" kini bisa isi beberapa transaksi (tanggal/jenis/nominal/foto masing-masing beda) dalam satu halaman via tombol "+ Tambah Transaksi", dikirim sekali jalan — tersimpan sebagai baris independen per transaksi, tidak ada perubahan database/Edge Function.
ADDED: PDF "Unduh PDF" di Rekap Pengeluaran menambah halaman "Lampiran Nota" berisi grid 2 kolom x 3 kotak foto nota per halaman (berlanjut ke halaman baru bila foto lebih banyak, satu foto tidak terpotong ganti halaman), tiap foto dilabeli No./tanggal/jenis/nominal agar cocok dengan baris tabel rekap. Tabel rekap & kolom tanda tangan tidak berubah.
CHANGED: app.js saja (fetch createSignedUrls bucket marketing-expense-photos + jsPDF.addImage); tidak ada migrasi.

VERSION: 0.8.6 (batas harian Cari Target; data wilayah NTB & Bali)
DATE: 2026-10-15

ADDED: Batas 60 permintaan riset target/hari/akun pada menu "Cari Target" (sebelumnya tidak ada batas sama sekali); tabel+fungsi baru marketing_research_daily_usage/marketing_research_reserve, pola sama seperti marketing_ai_daily_usage tapi terpisah (kuota Asisten AI tetap 30/hari, tidak terpengaruh). Notifikasi di form diubah jadi "Pencarian per hari setiap akun 60 target" (merah).
ADDED: Data wilayah Nusa Tenggara Barat (10 kabupaten/kota, 116 kecamatan) dan Bali (9 kabupaten/kota, 57 kecamatan) di data/wilayah.mjs, sumber sama (Kepmendagri No 300.2.2-2138 Tahun 2025 via dataset cahyadsn/wilayah) dengan data provinsi lain yang sudah ada.
CHANGED: Edge Function marketing v24 (pengecekan kuota riset target sebelum permintaan dikirim ke n8n).
MIGRATIONS: 20261015_marketing_research_daily_limit.

VERSION: 0.8.5 (foto Kunjungan PIC; sesi refresh otomatis; sinkron PIC Korlap/Admin)
DATE: 2026-10-14

ADDED: Foto kunjungan di menu 2 Kunjungan PIC, tahap "Lengkapi Detail" — unggah ke bucket marketing-visit-photos (path <uid>/pic-visits/<uuid>.ext, maks 10 MB), tombol "Lihat foto" di form dan riwayat; policy baru mengizinkan admin membaca foto milik akun lain.
ADDED: invokeFn (app.js) kini memastikan sesi masih berlaku sebelum tiap panggilan Edge Function, dan otomatis refreshSession() + kirim ulang sekali bila sempat kena "Sesi tidak valid" — mengatasi staf yang mengisi form lama (mis. Buat Penawaran Manual) lalu token akses sudah kedaluwarsa saat klik Generate.
CHANGED: Pemetaan PIC Korlap/Admin 152 dari 274 client (yang punya PIC Korlap) disinkronkan ke "Data Client Penawaran 2027 - Per PIC Korlap.xlsx" (105 client berubah korlap_raw/admin_raw + marketing_client_pics). 3 akun portal baru dibuat (PAK FERI, YAYA, NIKEN, password awal sama untuk semua — minta staf ganti lewat Ganti Kata Sandi); beberapa alias yang sebelumnya salah dibuatkan akun baru/salah tersambung dikoreksi ke akun existing: BAYOE→Bayu Brawarso, IZAR→Sohib (Shohib Izzar Muhammad), HARYANTO→Haryanto, KOKOH→Denis Setiawan, ADI(korlap, kode "BROWN")→Adi Putra Kristiawan. Diterapkan lewat Management API (python, token ~/.supabase_suportmarket_apikey_key), diverifikasi login sungguhan + query RLS — bukan lewat scripts/apply_migration.py karena ini perubahan data (UPDATE/INSERT baris), bukan migrasi skema.
MIGRATIONS: 20261014_pic_visit_photo (policy storage.objects saja, tidak ada perubahan skema tabel).
NOT TESTED: Upload foto PIC Visit dan retry sesi belum dicoba manusia di produksi setelah dipush — lihat docs/02-STATUS-PROGRES.md.

VERSION: 0.8.4 (menu Rekap RAB; menu HP drawer+bilah bawah)
DATE: 2026-10-12

ADDED: Menu utama "Rekap RAB" — daftar bebas (nama + link Spreadsheet + catatan) RAB yang sudah final; tabel marketing_rab_recap (RLS: semua staf aktif baca, hanya admin tulis lewat RPC marketing_save_rab_recap/marketing_delete_rab_recap); pencarian dengan datalist (ketik atau pilih); pratinjau lewat dialog yang sama dengan dokumen penawaran.
ADDED: Khusus tampilan HP (<=760px, tampilan web tidak berubah): logo RAY membuka drawer menu samping (Beranda, Client Lama, Target & Penawaran, Client Baru, Database, Rekap RAB, Pengeluaran) dengan ikon; sub-menu tiap bagian jadi bilah ikon tetap di bawah layar (latar biru tua, garis pembatas antar item, label ringkas tanpa nomor, item aktif disorot emas); layar Beranda (hero + Asisten Marketing) hanya tampil sebelum menu dipilih, bisa diakses lagi lewat drawer.
CHANGED: Menu "Database (Target & Harga)" dipisah jadi menu utama tersendiri "Database" (sebelumnya sub-tab ke-6 di menu Target & Penawaran).
MIGRATIONS: 20261012_marketing_rab_recap.

VERSION: 0.8.3 (Gaji Pokok terpisah dari UMK Setempat di RAB)
DATE: 2026-10-09

ADDED: Isian opsional "Gaji Pokok" pada form penawaran (target dan manual); kolom marketing_offers.gaji_pokok (NULL = sama dengan UMK). RAB: G10 = Gaji Pokok, THR mengikuti Gaji Pokok, sedangkan JKK/JKM/JHT/BPJS Kesehatan dihitung dari UMK Setempat (rumus `=UMK*persentase` ditulis langsung per sel) dengan keterangan "Dihitung dari UMK Setempat <kota> <tahun> (Rp ...)". Label baris gaji: "Gaji Pokok (UMK ...)" bila sama dengan UMK, "Gaji Pokok" bila berbeda.
CHANGED: Edge Function marketing v22; workflow n8n R7kXoTLBk8X0d4cy (node Validasi Penawaran Web dan Isi Data RAB); template n8n diperbarui.
MIGRATIONS: 20261009_offers_gaji_pokok.

VERSION: 0.8.2 (penyesuaian RAB)
DATE: 2026-10-09

CHANGED: Google Sheet RAB hasil generator web: baris Kompensasi dikosongkan (nilai), baris JP dikosongkan (nilai dan persentase; subtotal persentase menjadi 8,24%) dengan keterangan "Sesuai Kebijakan Client"; komponen BPJS (JKK, JKM, JHT, Kesehatan) diberi keterangan "Dihitung dari UMK Setempat <kota/kab> <tahun>"; isian UMK pada form kini berlabel "UMK Setempat" dan menjadi acuan Gaji Pokok + BPJS. Dipasang di workflow n8n R7kXoTLBk8X0d4cy (node Isi Data RAB), template di n8n/offer-documents.template.json diperbarui. Cadangan workflow lama: ~/.n8n_backups/offer-R7kXoTLBk8X0d4cy-sebelum-ubah-RAB-20261009.json (mesin pemilik).
NOT AFFECTED: template RAB asli di Drive dan workflow Telegram lama tidak diubah.

VERSION: 0.8.1 (daftar harga seragam & peralatan)
DATE: 2026-10-09

ADDED: Sub menu Database di Target, Penawaran & Database kini berisi Database Target, Harga Seragam (70 item), Harga Peralatan (25 item); tabel marketing_price_items + view marketing_price_list (staf hanya harga jual) + RPC marketing_save_price_item; admin ubah/tambah/ekspor; 6 item ditandai perlu diverifikasi.
MIGRATIONS: 20261009_marketing_price_items.

VERSION: 0.8.0 (Client Active produksi, alat admin, panduan serah terima)
DATE: 2026-10-09

ADDED: Database Client Active (274 client, 551 relasi PIC) di Supabase dengan RLS per PIC; tabel Client Active dengan filter, tautan WhatsApp, kolom Google Maps, tanggal kontrak + sisa hari; admin: ubah/tambah/arsipkan client, centang PIC Korlap/Admin, pemetaan PIC→akun, riwayat perubahan, ekspor Excel, dasbor kunjungan per PIC Korlap; PIC Visit dan Monitoring & Tindaklanjut tersimpan ke database (menggantikan simulasi); Edge Function: set_member_active, reset_member_password; admin ganti nama staf; asisten AI membaca client aktif, PIC Visit, Monitoring; skrip scripts/status_check.py, apply_migration.py, deploy_function.py; folder docs/ + CLAUDE.md.
CHANGED: Role admin dipegang 4 akun (super admin). Edge Function marketing versi 21. Seluruh data contoh/pratinjau di clients-preview.js dan index.html dihapus.
MIGRATIONS: 20261009_marketing_clients_pic, _pic_visits, _client_admin, _member_name, _client_lifecycle, _client_offers (urutan diterapkan sesuai kronologi 9 Okt).
NOT TESTED: login admin/staf asli untuk menu 2, 3, tombol nonaktifkan/reset sandi; lihat docs/02-STATUS-PROGRES.md.

VERSION: 0.7.1 (upload Excel akun staf)
DATE: 2026-10-07

ADDED: Menu upload `.xlsx` pada Pengaturan admin, pratinjau baris tanpa kata sandi, validasi maksimal 50 akun dan 2 MB, serta laporan hasil per username.
CHANGED: Template Excel yang sudah tersedia kini dapat dipakai sebagai masukan; pembuatan akun tetap melalui aksi `create_staff` satu per satu.
FIXED: Ketiadaan langkah upload setelah admin mengunduh dan mengisi template.
REMOVED: Tidak ada fitur lama yang dihapus.
NOTES: Frontend commit `cea2994` dipush ke `main` dan GitHub Pages selesai sukses; enam aset fitur di domain produksi cocok dengan source. Tidak ada migration atau perubahan Edge Function. Pembaca Excel MIT versi 9.3.10 disimpan lokal bersama lisensinya. Proses berhenti pada kegagalan selain username yang sudah ada; akun yang berhasil dibuat sebelumnya tetap ada. Alur setelah login dan pembuatan akun nyata belum diuji.

VERSION: 0.7.0 (catatan operasional; tanpa perubahan kode aplikasi)
DATE: 2026-10-07

ADDED: `PROJECT_MEMORY.md` dan skill `rmp-marketing-portal` untuk kelanjutan proyek.
CHANGED: README, handoff, dan hasil uji disesuaikan dengan status Supabase terbaru.
FIXED: Keterangan lama yang menyebut secret AI belum terpasang.
REMOVED: Tidak ada.
NOTES: Secret `OPENAI_API_KEY` kini tercatat di Supabase; nilai key tidak disimpan di repository. Edge Function versi 12 aktif dan source produksi cocok dengan repository. Audit read-only menemukan tujuh tabel Marketing memakai RLS dan tidak memberi akses `anon`; bucket foto privat. Jawaban AI setelah login dan isolasi dua akun masih belum diuji. Tidak ada perubahan database, Edge Function, n8n, atau frontend dalam pembaruan dokumentasi ini.

VERSION: 0.7.0 (pencarian Marketing dan akun staf tanpa kolom email)
DATE: 2026-10-06

ADDED: Pencarian data Marketing dengan ringkasan GPT-6 Luna melalui Edge Function, batas 30 permintaan AI per akun per hari, pembuatan akun staf dengan username/kata sandi/folder Drive, serta template Excel kosong untuk 50 staf.
CHANGED: Form login menerima username staf atau identitas akun lama; form admin tidak meminta email staf. API key dibaca hanya dari secret `OPENAI_API_KEY` di server.
FIXED: Tidak ada credential AI yang perlu disimpan di frontend atau repository.
REMOVED: Kolom email dan link aktivasi dari form pembuatan akun baru. Endpoint undangan lama tetap ada untuk kompatibilitas.
NOTES: Migration batas AI diterapkan dan diverifikasi; Edge Function `marketing` versi 11 aktif, serta frontend commit `04e46a2` terbit di GitHub Pages. Secret `OPENAI_API_KEY` belum terpasang sehingga pencarian sumber tersedia tetapi ringkasan AI belum aktif. Pencarian Drive terbatas pada tautan file yang sudah tercatat di Supabase; Progress/PIC Visit masih pratinjau. Uji Auth staf dan AI end-to-end belum dilakukan.

VERSION: 0.6.14 (monitoring New Client)
DATE: 2026-10-06

ADDED: Dashboard Sales Visit dan PIC Visit di bagian atas submenu New Client,Visit & Progress, memakai ringkasan kunjungan yang sama dengan dashboard klien aktif. Sales Visit ditampilkan lebih dulu pada panel New Client.
CHANGED: Submenu New Client `Progres & Pengingat` menjadi `Monitoring & Tindaklanjut`; judul panel dan keterangan pratinjau mengikuti nama dan sumber data yang benar.
FIXED: Status muat Sales Visit, perubahan PIC Visit, dan kondisi gagal muat kini diperbarui pada kedua dashboard dari satu fungsi render.
REMOVED: Tidak ada fungsi lama yang dihapus.
NOTES: Dirilis ke production pada commit `630a087`; build/deploy GitHub Pages sukses dan HTML/JS/CSS live cocok SHA-256 dengan source. Sales Visit tetap dibaca dari pemuatan Supabase yang sudah ada; PIC Visit dan progres target masih pratinjau. Tidak ada perubahan backend, n8n, Sheet, atau Drive. Interaksi setelah login nyata belum diuji.

VERSION: 0.6.13 (dashboard kunjungan pada Monitoring & Tindaklanjut)
DATE: 2026-10-06

ADDED: Dashboard di bagian atas submenu klien aktif yang merangkum dan menampilkan input PIC Visit simulasi serta maksimal 100 Sales Visit terbaru yang dapat diakses akun. Ada status perlu detail, tautan ke kedua menu sumber, dan tombol muat ulang Sales Visit.
CHANGED: Submenu klien aktif `Progress & Pengingat` menjadi `Monitoring & Tindaklanjut`; judul panel dan tombol menuju panel mengikuti nama baru.
FIXED: Ringkasan Sales Visit dikosongkan saat keluar akun dan respons muat lama diabaikan setelah akun berganti. Error pemuatan Sales Visit ditampilkan tanpa menampilkan data lama.
REMOVED: Tidak ada data atau alur simpan lama yang dihapus.
NOTES: Dirilis ke production pada commit `d29ab24`; GitHub Pages berhasil deploy dan HTML/JS/CSS live cocok SHA-256 dengan source. PIC Visit dan tindak lanjut klien aktif tetap simulasi yang hilang saat reload. Sales Visit dibaca dari pemuatan Supabase yang sudah berjalan, sesuai akses akun; dashboard hanya baca. Backend, n8n, Sheet, dan Drive tidak diubah. Alur setelah login nyata belum diuji.

VERSION: 0.6.12 (judul workspace Marketing)
DATE: 2026-10-06

ADDED: Tidak ada.
CHANGED: Judul workspace menjadi "Aktivitas Marketing & Klien" dan keterangannya menjadi "Kelola target pasar, kunjungan, penawaran, follow-up, dan klien aktif dalam satu tempat". Keterangan ditampilkan juga pada layar HP.
FIXED: Keterangan workspace sebelumnya tersembunyi pada lebar layar hingga 760 px.
REMOVED: Tidak ada.
NOTES: Hanya teks HTML dan satu aturan CSS. Dirilis ke production pada commit `e35a150`; build dan deploy GitHub Pages sukses, serta HTML/CSS live cocok byte per byte dengan source. Tampilan setelah login nyata belum diuji.

VERSION: 0.6.11 (pratinjau alur klien aktif per PIC)
DATE: 2026-10-06

ADDED: Submenu Database Client Active dengan filter PIC RMP, PIC Visit dua tahap beserta kategori, kontak, tenaga kerja, catatan, dan lokasi HP opsional seperti Sales Visit, serta Progress & Pengingat penawaran ulang dengan respons dan riwayat simulasi.
CHANGED: Menu Active Client,Repitching & Progress dipindahkan ke paling kiri; navigasi menjadi menu induk dengan tiga submenu.
FIXED: Detail database mengikuti filter PIC dan tautan PIC Visit memilih klien yang dibuka.
REMOVED: Tidak ada fitur atau data production yang dihapus.
NOTES: Frontend dirilis ke production pada commit `334a350`; build GitHub Pages berstatus `built`, HTTPS 200, dan HTML/JS/CSS live cocok SHA-256 dengan source. Data klien/PIC fiktif hanya di memori browser; foto tidak diunggah. Backend Supabase, Sheet, Drive, n8n, dan mode progres target tidak diubah. Aktivasi data nyata memerlukan sumber klien/PIC tervalidasi dan persetujuan production terpisah. Interaksi setelah login production belum diuji.

VERSION: 0.6.10 (nama menu Marketing)
DATE: 2026-10-06

ADDED: Tidak ada.
CHANGED: Label menu utama Sales Visit & Progress menjadi New Client,Visit & Progress; label Klien Aktif & Penawaran Ulang menjadi Active Client,Repitching & Progress.
FIXED: Tidak ada.
REMOVED: Tidak ada.
NOTES: Hanya teks navigasi dan dokumentasi. Panel, submenu, mode pratinjau, serta backend tidak diubah. Rilis frontend `95eb039` terbit di production; build GitHub Pages selesai, HTTPS 200, dan HTML live cocok dengan source.

VERSION: 0.6.9 (pengelompokan menu Marketing)
DATE: 2026-10-06

ADDED: Submenu Sales Visit dan Progres & Pengingat di bawah Sales Visit & Progress; Database Target menjadi submenu keempat pada Target, Penawaran & Database.
CHANGED: Navigasi Kunjungan dan Progres & Pengingat menjadi satu kelompok; label menu kunjungan berubah menjadi Sales Visit; menu Target & Penawaran berubah menjadi Target, Penawaran & Database.
FIXED: Tidak ada.
REMOVED: Tombol menu utama Kunjungan, Progres & Pengingat, dan Database Target yang terpisah; panel dan data lama tetap dipertahankan.
NOTES: Publikasi frontend ke production disetujui pada 2026-10-06 dan dirilis pada commit `e5e036e`. GitHub Pages build selesai, HTTPS 200, dan HTML/JS/CSS live cocok dengan source. `progressEnabled` tetap `false`; progres masih pratinjau. Tidak ada perubahan backend, migration, atau n8n.

## Versi 0.6.8 — 2026-10-05

ADDED: Form kunjungan dua tahap, pemilihan kunjungan tersimpan, beberapa bagian kerja dengan jumlah, waktu kunjungan dari server, status marketing.
CHANGED: Arsip surat teks lama disembunyikan; field telemarketing dan catatan follow up keluar dari form kunjungan.
FIXED: Tahap pertama dapat disimpan tanpa respons/catatan tahap kedua; data historis dipertahankan saat melengkapi detail.
REMOVED: Tidak ada data atau tabel yang dihapus.
NOTES: Persetujuan produksi diterima. Header Sheet AG–AI, dua node n8n aktif, Edge Function, dan frontend GitHub Pages diperbarui dalam rilis ini. Workflow memetakan kolom AG–AI untuk tahap, waktu, dan status; ringkasan bagian kerja memakai kolom yang ada.

# CHANGELOG

VERSION: 0.6.7 (pemutakhiran ikon tab dan izin template)
DATE: 2026-10-05

ADDED: Pembaruan favicon pada event `pageshow` dengan URL ikon baru agar Chrome memuat ulang ikon pada navigasi halaman.
CHANGED: Kedua template Google Drive telah diubah pemilik menjadi akses umum `Dibatasi`.
FIXED: Credential Google Drive n8n terverifikasi masih dapat membaca, menyalin, dan mengedit kedua template setelah pembatasan izin.
REMOVED: Izin umum `anyone with link: writer` dari kedua template.
NOTES: Workflow diagnostik izin sementara telah dihapus. Tampilan ikon pada profil browser pengguna belum dapat diamati langsung; endpoint ikon dan HTML production diuji setelah deploy.

VERSION: 0.6.6 (favicon standar browser)
DATE: 2026-10-05

ADDED: `favicon.ico` multiukuran dan PNG persegi dari logo RAY yang sama.
CHANGED: HTML memakai `/favicon.ico` untuk tab browser dan PNG persegi untuk Apple Touch.
FIXED: Jalur standar `/favicon.ico` sebelumnya HTTP 404, sehingga browser masih menampilkan ikon huruf “R”.
REMOVED: Tidak ada.
NOTES: Logo sumber tetap `logo-ray.png`; ukuran ikon dibuat 16–256 piksel agar terbaca pada tab browser.

VERSION: 0.6.5 (favicon dan audit akses generator)
DATE: 2026-10-05

ADDED: URL favicon khusus dengan nama file baru untuk memaksa browser mengambil ulang lambang RAY.
CHANGED: Relasi favicon memakai path absolut dan `shortcut icon`; ikon Apple memakai aset yang sama.
FIXED: Callback kegagalan diuji pada Edge Function production: penawaran uji berubah dari `processing` menjadi `error` dengan pesan tersimpan.
REMOVED: Tidak ada.
NOTES: OAuth Google Drive n8n terverifikasi sebagai `yasiryasir1602@gmail.com`; akun itu punya izin `writer` eksplisit dan akses baca/salin/edit ke kedua template. Izin umum `anyone with link: writer` masih ada karena konektor yang tersedia tidak mendukung pencabutannya dan permintaan perubahan izin sebelumnya ditolak oleh peninjauan otomatis. Cabang error penuh dalam n8n belum dipicu secara terkendali.

VERSION: 0.6.4 (penawaran manual production)
DATE: 2026-10-05

ADDED: Form penawaran manual dengan tanggal, penerima, nama/alamat instansi, wilayah, UMK, dan jumlah Security, Cleaning Service, Pramubakti, Driver; migration `20261005_manual_offers.sql` untuk menyimpan isian tanpa lead riset; jalur n8n yang mengisi Google Docs dan baris jumlah personel RAB; favicon RAY pada tab browser.
CHANGED: Draft surat teks lama tetap bisa dibuka di bawah form manual; workflow penawaran standar dari target review tetap memakai alur sebelumnya.
FIXED: Draft callback penawaran menyerialisasi body JSON saat cabang error agar status tidak tertahan di `processing`.
REMOVED: Tidak ada.
NOTES: Setelah persetujuan pemilik, migration diterapkan, empat node workflow n8n aktif diperbarui, Edge Function `marketing` versi 8 dideploy, dan frontend dipush. Uji internal penawaran manual menghasilkan Docs/RAB di folder Yasir dan Supabase `done`. Jumlah personel masuk baris 9 RAB; harga template tetap per orang per bulan dan tidak otomatis menjadi total kontrak. Callback jalur gagal belum diuji end-to-end.

VERSION: 0.6.3 (template penawaran aktif dan teruji)
DATE: 2026-10-05

ADDED: Uji penawaran internal dengan Google Docs, Google Sheets RAB, folder Drive Yasir, dan status Supabase.
CHANGED: Dua ID template rapi dipasang kembali ke workflow n8n penawaran setelah akses Google diperbarui pemilik.
FIXED: Gagal menyalin template akibat 404; eksekusi internal `1293` selesai dengan dua file dan callback `done`.
REMOVED: Tidak ada.
NOTES: Backup workflow sebelum perubahan tersimpan lokal di `private/`. Callback pada jalur error belum diperbaiki. Dua template saat ini berbagi akses umum `anyone with link: writer`; perlu diganti ke izin akun n8n tertentu setelah email credential diketahui.

VERSION: 0.6.2 (koreksi cache dan formulir)
DATE: 2026-10-05

ADDED: Versi URL aset CSS dan JavaScript agar rilis halaman memuat pasangan file yang sama.
CHANGED: Ukuran select dan input di semua menu disamakan menjadi tinggi 54 px, lebar penuh, dan teks 16 px, termasuk aturan layar kecil.
FIXED: Navigasi Target & Penawaran yang gagal saat HTML terbaru memakai JavaScript lama dari cache.
REMOVED: Tidak ada.
NOTES: Uji generator dengan template rapi gagal pada salinan Google Drive karena credential n8n menerima 404. Workflow dikembalikan ke dua ID template asli; permintaan berbagi salinan ditolak oleh peninjauan persetujuan otomatis. Dokumen rapi belum aktif pada generator production. Satu record uji internal ditandai error, tanpa file baru di Drive.

VERSION: 0.6.1 (draft tata letak penawaran dan navigasi HP)
DATE: 2026-10-05

ADDED: Submenu Target & Penawaran untuk Cari Target, Review Hasil, dan Buat Penawaran; riwayat menu untuk tombol Back browser.
CHANGED: Pilihan formulir disamakan dengan lebar input lain; draft surat teks lama dilipat di bawah generator Google Docs/RAB. Salinan template Docs dan RAB dibuat untuk pemeriksaan tata letak.
FIXED: Pada salinan Docs, blok penerima tidak lagi memakai tab/spasi panjang. Pada salinan RAB, objek gambar bertuliskan `T. RAY MITRA` diperbaiki menjadi `PT. RAY MITRA`, dan tanggal di `J36:L36` disejajarkan ke kanan. Rumus PPN 12% tetap.
REMOVED: Tidak ada fungsi lama yang dihapus.
NOTES: Dua salinan template QA sempat ditunjuk oleh workflow penawaran n8n, lalu dikembalikan ke template asli setelah uji akses gagal. Halaman dipublikasikan lewat commit `e4e9168` di GitHub Pages; build sukses. Hasil uji berikutnya dicatat pada versi 0.6.2.

VERSION: 0.1.0 (persiapan migrasi)
DATE: 2026-10-04

ADDED: Halaman Marketing mandiri, konfigurasi publishable Supabase, skema RLS berbasis anggota, Edge Function, skrip persiapan workflow n8n dan impor data historis.

CHANGED: Riset baru dirancang menyimpan status dan hasil di Supabase serta memakai webhook baru `raykerja-target`.

FIXED: Salinan workflow baru menangani hasil riset kosong dan research ID unik dari Edge Function.

REMOVED: Tidak ada fungsi lama yang dihapus.

NOTES: Perubahan produksi belum diterapkan. Workflow RAY AI lama tetap aktif. Implementasi surat berbasis template dan perlu tinjauan manual. Auth baru membatasi data dengan tabel anggota dan menutup signup publik saat deployment.

VERSION: 0.2.0 (penyesuaian subdomain dan multiakun)
DATE: 2026-10-04

ADDED: Pengaturan folder Drive per akun, undangan staf oleh admin, dua webhook riset/surat, callback status file Drive, RLS riset dan target per pemilik.
CHANGED: Domain menjadi `marketing.raykerja.cloud`; DNS apex tetap. Salinan riset memakai JSON dan surat memakai TXT dalam folder tiap akun.
FIXED: Hasil riset tanpa target tetap masuk callback; status `partial` jika data Supabase berhasil tetapi Drive gagal.
REMOVED: Tidak ada.
NOTES: Semua perubahan masih lokal dan belum diuji end-to-end di produksi.

VERSION: 0.2.1 (aktivasi akun tanpa SMTP)
DATE: 2026-10-04

CHANGED: Admin membuat link aktivasi staf di halaman dan membagikannya secara privat. Supabase default SMTP tidak dipakai untuk undangan staf berikutnya.
NOTES: SMTP khusus belum dikonfigurasi; pengiriman link masih dilakukan oleh admin.

VERSION: 0.3.0 (kunjungan lapangan dari HP)
DATE: 2026-10-04

ADDED: Form kunjungan ramah HP berdasarkan 30 kolom tab `DataMarketing`, lokasi opsional, unggah foto privat ke Supabase Storage, salinan foto ke Drive akun, status dan pengulangan sinkronisasi Sheet, daftar laporan untuk pemantauan admin.
CHANGED: Navigasi menempatkan Kunjungan sebagai menu pertama. Google Sheet mendapat kolom AE `ID LAPORAN` dan AF `EMAIL MARKETING`; header dibekukan. Edge Function dan n8n mendukung append/update berdasarkan ID laporan.
FIXED: Koreksi mapping ekspresi n8n dan callback ketika Google Sheets tidak mengembalikan nomor baris. Izin INSERT/UPDATE bawaan `authenticated` pada tabel kunjungan dicabut; penulisan hanya melalui Edge Function.
REMOVED: Tidak ada fitur lama yang dihapus.
NOTES: Dua jalur webhook diuji dengan laporan sementara, termasuk foto ke folder Drive Yasir; data Sheet dan Supabase uji dibersihkan. HTTPS GitHub Pages sudah aktif; uji tombol dari browser masih memerlukan sesi login pengguna.

VERSION: 0.4.0 (draft progres dan pengingat)
DATE: 2026-10-04

ADDED: Menu progres per target dengan tahap proposal, penawaran, follow up berulang, deal/gagal; timeline aktivitas; daftar follow up jatuh tempo; pilihan surat yang sudah tersimpan di Drive; dua tabel Supabase dan fungsi transaksi.
CHANGED: Draft workflow kunjungan menambah empat kolom ringkasan progres di Sheet tanpa mengubah kolom A–AF. Edge Function menambah aksi `record_progress` dan memakai webhook kunjungan untuk menyinkronkan keadaan terbaru.
FIXED: Status sinkronisasi gagal pada formulir progres ditampilkan sebagai pesan error, walau riwayat sudah tersimpan.
REMOVED: Tidak ada.
NOTES: Perubahan masih lokal. Migration, header Sheet, n8n, Edge Function, dan GitHub production belum diubah. Pengingat saat ini berada di halaman; kanal kirim otomatis belum dipilih/diotorisasi.

VERSION: 0.4.1 (pratinjau halaman)
DATE: 2026-10-04

ADDED: Mode simulasi progres dengan target dan timeline contoh di halaman Marketing; label pratinjau menjelaskan bahwa data tidak tersimpan.
CHANGED: `config.js` menetapkan `progressEnabled: false`, sehingga halaman tidak memanggil tabel progres yang belum diterapkan. Form progres dapat dicoba di browser dan kembali ke contoh awal setelah reload.
FIXED: Menu pratinjau dapat dinilai tanpa perubahan Supabase, Sheet, workflow n8n, atau Edge Function produksi.
REMOVED: Tidak ada.
NOTES: Sesuai arahan terbaru, hanya halaman GitHub Pages yang dipublikasikan pada tahap ini; backend progres tetap menunggu penilaian.

VERSION: 0.4.2 (menu langkah kunjungan)
DATE: 2026-10-04

ADDED: Tiga tombol langkah berjudul huruf besar dan tombol lanjut pada langkah 1–2.
CHANGED: Form kunjungan menampilkan satu bagian aktif, sehingga halaman HP lebih ringkas. Nilai isian tetap ada saat pindah langkah.
FIXED: Validasi saat Simpan membuka bagian tersembunyi yang berisi kolom belum valid.
REMOVED: Tidak ada field atau alur simpan yang dihapus.
NOTES: Perubahan hanya HTML, CSS, dan JavaScript halaman; Supabase, Sheet, Edge Function, dan n8n tidak diubah.
VERSION: 0.5.0 (tema RAY dan pratinjau klien aktif)
DATE: 2026-10-04

ADDED: Logo RAY asli, stylesheet tema biru/emas, menu pratinjau Klien Aktif & Penawaran Ulang, filter/tenggat, detail kontrak, dan simulasi riwayat; dokumentasi referensi CRM GitHub.
CHANGED: Judul workspace mencakup klien aktif; warna status frontend mengikuti biru RAY.
FIXED: Logo huruf R sementara diganti aset yang sama dengan portal Keuangan dan RAY AI.
REMOVED: Tidak ada fungsi lama yang dihapus.
NOTES: Disetujui untuk production dan dipublikasikan ke GitHub Pages pada 2026-10-04. Menu baru memakai tiga perusahaan fiktif di memori browser. Backend klien aktif tidak diubah.
VERSION: 0.5.1 (paket serah terima GitHub)
DATE: 2026-10-04

ADDED: `PROJECT_HANDOFF.md`, `AGENTS.md`, tiga template workflow n8n tanpa credential/secret, dan script ekspor template.
CHANGED: README menunjuk panduan pindah platform.
FIXED: Repository sekarang memuat definisi alur n8n yang aman untuk dibagikan, sehingga platform lain tidak bergantung pada draft privat di komputer asal.
REMOVED: Tidak ada fitur production yang dihapus.
NOTES: Template n8n belum siap diaktifkan sebelum credential, Sheet ID, dan secret dikonfigurasi di lingkungan tujuan. Tidak ada perubahan pada workflow n8n production, Supabase, atau data.
VERSION: 0.5.2 (navigasi Pengaturan)
DATE: 2026-10-04

ADDED: Tombol Pengaturan di header dan tombol Keluar dari akun di dalam halaman Pengaturan.
CHANGED: Pengaturan dikeluarkan dari tab menu utama; tombol Keluar tidak lagi berada di header.
FIXED: Header HP 320 px tetap muat; data akun dan panel admin dibersihkan saat keluar, dan kegagalan sign out ditampilkan.
REMOVED: Tidak ada fungsi Auth atau Pengaturan yang dihapus.
NOTES: Perubahan lokal pada HTML, CSS, dan visibilitas tombol; Supabase, n8n, serta data tidak diubah.

VERSION: 0.6.0 (webhook penawaran web dan perbaikan parsial RUP)
DATE: 2026-10-04

ADDED: Menu Review Hasil; generator Google Docs surat pengantar dan Google Sheets RAB dari target yang disetujui; tabel `marketing_offers`; workflow n8n web portabel; informasi paket RUP, pagu, kebutuhan, dan bukti jumlah personel pada review pemerintah.
CHANGED: Workflow riset memakai SiRUP langsung dengan parameter dan header lengkap, tahun anggaran sebelumnya, pembacaan halaman detail paket, dan pencarian dokumen resmi sebagai cadangan. Generator RAB web memakai tahun dinamis dan payload JSON aman untuk nama target bertanda kutip.
FIXED: Perpindahan dari Review Hasil ke penawaran menunggu opsi target selesai dimuat.
REMOVED: Tidak ada fitur production yang dihapus.
NOTES: Migration, workflow n8n, secret, dan Edge Function sudah diterapkan. Penawaran web lulus uji webhook sampai file Drive. Pembacaan SiRUP di server n8n masih HTTP 403 sehingga riset anggaran pemerintah belum lulus. GitHub Pages telah diperbarui dan diverifikasi. Tombol setelah login belum diuji.

## 0.7.1 — 2026-10-07 (source saja, belum diterapkan ke produksi)
- Jalur cadangan data Sales Visit ke folder Drive masing-masing staf: file `Backup_Kunjungan_<id>.json` dibuat sekali, lalu diperbarui di tempat pada sinkron berikutnya.
- Migration `20261007_visit_backup.sql` (kolom `backup_*`), Edge Function menyimpan hasil cadangan dari callback n8n, daftar kunjungan menampilkan tautan cadangan.
- Template `n8n/visit-to-sheet.template.json` ditambah 6 node (dibuat oleh `scripts/prepare_visit_backup_n8n.py` dari workflow aktif). Logika node kode diuji lokal; belum ada eksekusi n8n/Drive nyata.

## 0.8.0 — 2026-10-07 (Tahap 2: progres aktif)
- Migration `20261004_marketing_progress.sql` dipasang di produksi (RLS aktif, browser hanya SELECT, tulis lewat Edge Function). `progressEnabled: true`.
- Uji isolasi di database (transaksi dibatalkan): staf hanya melihat progres miliknya, tidak bisa menulis ke kunjungan staf lain atau insert langsung, anon ditolak, admin melihat semua.
- Edge Function versi 14 mengirim riwayat progres ke n8n; file backup Drive staf memuat `riwayat_progres`.
- Kolom Sheet baru untuk progres (AJ–AM pada draf lama) sengaja tidak dipakai; follow up/respons memakai kolom yang sudah ada.

## 0.8.1 — 2026-10-07 (backup Drive tanpa n8n)
- Backup kunjungan + progres ke Drive staf kini lewat **Apps Script "Drive Gateway"** (`apps-script/drive-gateway/`), dipanggil Edge Function `marketing` (versi 18) dengan secret `DRIVE_GATEWAY_SECRET`/`DRIVE_GATEWAY_URL`. Tanpa n8n dan tanpa kunci JSON Google.
- Hasil: Google Sheet "Riwayat Kunjungan - <nama>" (tab Kunjungan, Riwayat Progres, Petunjuk; salinan baca) di folder staf, ditambah JSON mesin di subfolder `_backup_mesin`. Diperbarui di tempat, tidak membuat file baru.
- Edge Function mengulang panggilan sampai 3 kali bila Apps Script membalas error sementara.
- Workflow n8n kunjungan kembali ke 9 node asli (Sheet DataMarketing + foto). Template n8n dikembalikan.
- Uji: 28 akun aktif x (kunjungan + progres fiktif) lewat `sync_visit` dengan sesi tiap akun: 28/28 `done`; folder induk setiap Sheet diverifikasi di Drive. Data uji dibersihkan.
