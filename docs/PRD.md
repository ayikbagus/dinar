# PRD: Website Nembak Pacar ("For The Prettiest Girl")

## 1. Ringkasan
Website mobile-first, front-end only, berisi pengalaman romantis satu halaman untuk menyatakan perasaan ke pacar. Penerima membuka amplop, mendengar musik, membaca surat dan alasan, melihat galeri foto, lalu menjawab pertanyaan "And now, do you want to be my Girlfriend?" lewat tombol Yes/No.

## 2. Tujuan
- Penerima merasa spesial dan terkejut secara positif.
- Pengalaman mulus di HP (target utama: Chrome Android dan Safari iOS).
- Konten (teks, foto, lagu) mudah diganti tanpa menyentuh logika kode.

## 3. Non-Goals
- Tidak ada database, backend, login, atau analytics.
- Tidak ada fitur multi-user, CMS, atau komentar.
- Tidak dioptimalkan untuk desktop (cukup tidak rusak, tampil di tengah dengan lebar maksimal ~480px).

## 4. Pengguna
Satu orang: pacar. Dibuka lewat link yang dikirim langsung, hampir pasti dari HP.

## 5. Tech Stack (keputusan)
- Vite + React (JavaScript)
- Tailwind CSS
- Framer Motion untuk animasi
- Deploy: Vercel
- Semua konten statis dari `src/data/content.js`, aset di `public/`

Alasan: tanpa database, jadi tidak perlu Next.js. Vite lebih ringan dan cepat.

## 6. Struktur Halaman (satu halaman, scroll vertikal)

### 6.1 Aturan Wording & Desain
1. **Hero heading tetap:** `"For The Prettiest Girl In The World"`. Abaikan kata `"Entire"` dari layar Stitch.
2. **Sumber kebenaran wording lain:** Untuk semua teks UI lainnya (yang termasuk ruang lingkup kept section), **layar dark Stitch adalah sumber kebenaran** (lihat tabel "Wording per screen" di `docs/STITCH-REFERENCE.md`). Jangan timpa wording Stitch dengan wording PRD lama.
3. **Sumber kebenaran visual:** 4 warna dasar, maksimal 8 derived tokens (termasuk `#591733` sebagai `on-accent`), dan aturan teknis (inline SVG, tanpa emoji sebagai ikon UI, `prefers-reduced-motion`) mengikuti `docs/DESIGN.md`. Font (`Playfair Display`, `Literata`, `Manrope`), radius, spacing, side padding, dan tata letak mengikuti 9 layar dark Stitch (sudah disinkronkan ke `docs/DESIGN.md`) di dalam container tengah `max-width: 480px`.
4. **Pemisahan konten placeholder:** Konten personal/placeholder (nama pacar, nama pengirim, isi surat, teks alasan, array label ejekan tombol No, caption foto, judul lagu/artis) tetap berada di `src/data/content.js`. PRD hanya menyimpan wording UI tetap (heading, subheading, label, tombol).
5. **Ruang lingkup interaksi (final):** Hanya pertahankan interaksi: **buka amplop, play/pause musik, lightbox close/prev/next (+ swipe/zoom), Yes, dan No**. Semua tombol/elemen tambahan khusus Stitch dibuang (lihat 6.3).

### 6.2 Daftar Section & Wording UI Tetap

| # | Section | Wording UI Tetap | Konten Placeholder (`content.js`) | Perilaku |
|---|---------|------------------|-----------------------------------|----------|
| 1 | Opening | Heading: `"A letter for you"` · Subheading: `"A tender keepsake waiting in ink"` · Tombol: `"Tap to open"` · Label kredit: `"made by {senderName}"` | `senderName` | Tap: amplop terbuka & surat naik (memakai visual unfolding Stitch sebagai referensi animasi, ~1.5–2 detik), lalu transisi ke Hero dan memulai musik (syarat browser mobile). Scroll dikunci sebelum dibuka |
| 2 | Hero + Music | Heading **(tetap)**: `"For The Prettiest Girl In The World"` · Label musik: `"Play Music"` · Label samping: `"Listen while you read..."` · Petunjuk scroll: `"Scroll down to unfold"` | `girlfriendName`, cover album, judul lagu, artis | Hanya tombol play/pause + progress bar + waktu. Musik lanjut saat scroll. Tetap jalan tanpa crash jika file MP3 belum ada |
| 3 | Love Letters For You | Heading: `"Love Letters For You"` · Label penutup: `"Always & truly"` | Salam (`Dear {girlfriendName},`), 2-4 paragraf surat, tanda tangan (`senderName`) | Fade-in saat masuk viewport |
| 4 | Reason Why You So Special For Me | Heading: `"Reason Why You So Special For Me"` · Nomor kartu: `"01"`–`"05"` | 5 alasan (judul + 1 kalimat) | Muncul bertahap saat scroll, tersambung garis timeline vertikal |
| 5 | About You (Galeri) | Heading: `"About You"` · Subheading: `"Quiet fragments of warmth caught in time."` · Penghitung lightbox: `"{index} / {total}"` | 8 foto + caption | Grid 2 kolom polaroid. Tap foto: lightbox fullscreen dengan tombol close, prev/next, swipe, dan pinch/double-tap zoom |
| 6 | The Final Question (Proposal) | Heading: `"And now, do you want to be my"` / `"Girlfriend?"` · Subheading: `"Every letter, every memory, has quietly led to this one question."` · Tombol Yes: `"Yes, Forever"` (+ ikon hati SVG) · Tombol No awal: `"No"` · Footer: `"Penned with all my love, always."` | Array taunt tombol No (`["Are you sure?", "Catch me if you can!", "Almost had it!", "Still no?"]`) | Container `min-height: 100dvh`. Lihat bagian 7 |
| 7 | Finally Official (Celebration) | Label tape: `"Forever"` · Chip: `"Promise Accepted"` · Heading: `"Finally We’re Official,"` / `"Thankyou So Much Sayang"` (+ ikon hati SVG) · Subheading: `"From this quiet moment forward, every tomorrow is ours."` · Penutup: `"From your man, {senderName}"` | Foto Celebration, caption foto, `senderName` | Menggantikan isi section 6 **in-place** (container `min-height: 100dvh`) saat Yes ditekan, scroll otomatis ke atas section 6, dan memunculkan hujan hati/kelopak `position: fixed; pointer-events: none` |

### 6.3 Elemen Khusus Stitch yang Dibuang (Dikonfirmasi)
Semua elemen tambahan berikut dari Stitch **tidak dibangun**:
- Layar terpisah `"The Seal is Broken"` (diganti animasi amplop di Opening; visualnya hanya referensi animasi).
- Kartu kutipan di Hero dan badge `"Nº 1012"`.
- Tombol player selain play/pause (prev, next, repeat, heart).
- Tombol `"Fold & Keep"` di Love Letters.
- Tombol `"Add a Memory Note"` & `"Save to Keepsakes Folio"` di Reasons (serta footnote tambahan per kartu).
- Tombol `"Add a Memory Note"` & kartu kutipan di Galeri (`About You`).
- Lightbox soundtrack bar, film badge, tombol `"Story"`, `"Save to Keepsake Box"`, dan tombol favorit.
- Bottom sheet `"You said yes!"` di Proposal.
- Tombol `"Save Our Milestone Date"` di Celebration.
- Teks `"Destiny says Yes"` dari siklus tombol No.

## 7. Aturan Tombol Yes/No
- Tombol mulai dengan label `"No"`. Tidak boleh bisa ditekan sampai selesai. Saat disentuh (`pointerdown`/`touchstart`, bukan hover), panggil `preventDefault` dan tombol langsung pindah ke posisi acak.
- Setiap kali menghindar, label tombol No berputar mengikuti array taunt di `src/data/content.js`: `"Are you sure?"` → `"Catch me if you can!"` → `"Almost had it!"` → `"Still no?"` (tanpa `"Destiny says Yes"`).
- Posisi baru harus selalu di dalam viewport/arena, tidak menutupi tombol Yes, dan tidak keluar layar.
- Setiap kali No disentuh, tombol Yes sedikit membesar (maksimal skala 1.6).
- Tombol Yes selalu bisa ditekan. Setelah ditekan, halaman scroll ke atas section 6, isi section 6 berganti **in-place** menjadi Celebration (`min-height: 100dvh`), dan lapisan hujan hati/kelopak `position: fixed; pointer-events: none` aktif.
- Tidak ada teks atau efek yang membuat penerima merasa dipaksa secara kasar. Nada tetap lucu dan manis.

## 8. Konten yang Harus Dikumpulkan (placeholder dulu di `src/data/content.js` & `public/`)
- Nama pacar, nama pengirim
- Teks surat (2-4 paragraf)
- 5 alasan (judul + 1 kalimat)
- Array label ejekan tombol No (`["Are you sure?", "Catch me if you can!", "Almost had it!", "Still no?"]`)
- 8 foto galeri + caption, 1 foto album/cover lagu, 1 foto untuk layar Celebration + caption (pakai placeholder lokal di `public/images/` dulu)
- 1 file lagu (mp3, ideal di bawah 6 MB) di `public/audio/`, judul dan nama artis (harus tetap jalan jika file belum ada)

## 9. Persyaratan Non-Fungsional
- Mobile-first, target lebar 360-430px, tinggi memakai `100dvh` (bukan `100vh`).
- Performa: foto dikompres (maks ~300 KB per foto, format WebP/JPG), lazy loading untuk galeri.
- Aksesibilitas dasar: teks kontras cukup, `alt` pada foto, hormati `prefers-reduced-motion`.
- Tidak ada konsol error. Berfungsi tanpa koneksi database/API apa pun.
- Jika file lagu gagal dimuat, website tetap jalan tanpa crash.

## 10. Kriteria Selesai
- [ ] Amplop terbuka dengan animasi dan musik mulai terputar di HP.
- [ ] Semua 7 section tampil sesuai desain Stitch dan DESIGN.md.
- [ ] Lightbox galeri bisa zoom, close, dan geser di HP.
- [ ] Tombol No tidak pernah bisa selesai diklik di Android dan iOS.
- [ ] Tombol Yes memunculkan layar Celebration.
- [ ] Ganti semua konten hanya dengan mengedit `content.js` dan folder `public/`.
- [ ] Ter-deploy di Vercel dan dites di minimal 2 HP berbeda.

## 11. Risiko
| Risiko | Dampak | Mitigasi |
|--------|--------|----------|
| Autoplay musik diblok browser | Musik tidak jalan | Mulai audio dari tap pertama di amplop |
| `100vh` bermasalah di Safari iOS | Layout terpotong | Pakai `100dvh` |
| Tombol No lompat keluar layar | Tombol hilang | Batasi posisi dengan bounding viewport |
| Foto terlalu besar | Loading lama di data seluler | Kompres dan lazy load |
| Link bocor sebelum waktunya | Kejutan rusak | Jangan bagikan link, pakai nama project yang tidak mudah ditebak |
