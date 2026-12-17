# Menyambungkan form Booking ke Google Spreadsheet

1. Buka sheets.google.com, buat spreadsheet baru, beri nama **Booking ACEA** (pakai akun Google ACEA).
2. Menu **Extensions (Ekstensi) → Apps Script**. Hapus isi file `Code.gs`, tempel seluruh isi `Code.gs` dari folder ini, lalu **Save**.
3. Klik **Deploy → New deployment**, ikon roda gigi → **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   Klik **Deploy**, izinkan akses (Authorize; kalau muncul peringatan "belum diverifikasi", pilih Advanced → Go to ...).
4. Salin **Web app URL** (berakhiran `/exec`).
5. Buka `index.html` di repo GitHub, cari `BOOKING_ENDPOINT`, tempel URL di antara tanda kutip:
   `var BOOKING_ENDPOINT='https://script.google.com/macros/s/XXXX/exec';` lalu Commit.
6. Coba booking dari website. Barisnya muncul di tab **Booking**, dan email notifikasi masuk ke aceapsycenter@gmail.com.

Catatan:
- Jangan bagikan spreadsheet ke publik. Isinya data pribadi klien (nama, keluhan).
- Kalau kode script diubah, buat **New deployment** lagi (atau Manage deployments → Edit → New version).
- Kolom **Status** bisa dipakai admin: Baru → Dihubungi → Terjadwal → Selesai.
- Kolom **WhatsApp** dan **Email** ikut tercatat (WhatsApp tersimpan dalam format 62…, siap diklik untuk chat). Kalau kamu sudah membuat tab Booking dengan versi skrip lama, hapus tab itu (atau baris judulnya) supaya kolom dibuat ulang dengan urutan baru.
