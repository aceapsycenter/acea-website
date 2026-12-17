# ACEA Psychology Center — aceapsycenter.com

Website statis (HTML/CSS/JS), di-deploy lewat GitHub Pages.

- `index.html` — seluruh halaman
- `assets/` — gambar, font, musik (`assets/audio/acea-lullaby.mp3`)
- `CNAME` — domain kustom; `robots.txt`, `sitemap.xml`, `google0445aec57f542e25.html` — SEO / verifikasi Google

## Yang perlu diisi/diganti
- **Feed Instagram otomatis**: buka `index.html`, cari `INSTAGRAM_FEED_URL` dan isi dengan URL feed dari behold.so.
- **Testimoni**: kartu bertanda `data-draft="true"` adalah draf; ganti/konfirmasi dengan testimoni asli.
- **Harga**: ada di bagian `id="harga"`; dan di daftar `SERVICES` (di dalam `<script>`) untuk form booking.
- **Booking → Google Spreadsheet**: ikuti `apps-script/PANDUAN.md`, lalu isi `BOOKING_ENDPOINT` di `index.html`.
