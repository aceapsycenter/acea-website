/**
 * ACEA Psychology Center — penerima booking dari website → Google Sheets
 * Tempel seluruh kode ini di Apps Script (Extensions > Apps Script) pada Google Sheet ACEA.
 */
const SHEET_NAME   = 'Booking';
const NOTIFY_EMAIL = 'aceapsycenter@gmail.com';   // email admin yang diberi notifikasi (kosongkan '' untuk mematikan)
const HEADERS = ['Waktu','Kode','Status','Layanan','Format / Wilayah','Estimasi Biaya','Nama / Instansi','WhatsApp','Email',
                 'Untuk','Pengalaman','Tanggal Pilihan','Waktu Pilihan','Psikolog','Keluhan','Sejak','Catatan / Tujuan'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const d = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#E7F1A8');
    }
    // cegah "formula injection": teks diawali = + - @ diberi tanda petik
    const c = v => { v = String(v == null ? '' : v).slice(0, 600); return /^[=+\-@]/.test(v) ? "'" + v : v; };
    const waktu = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss');
    const row = [waktu, c(d.kode), 'Baru', c(d.layanan), c(d.format), c(d.biaya), c(d.nama), c(d.wa), c(d.email),
                 c(d.untuk), c(d.pengalaman), c(d.tanggal), c(d.waktu), c(d.psikolog),
                 c(d.keluhan), c(d.sejak), c(d.catatan || d.tujuan)];
    sh.getRange(sh.getLastRow() + 1, 1, 1, row.length).setNumberFormat('@'); // teks, agar 0/62 di depan nomor tidak hilang
    sh.appendRow(row);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL, 'Booking baru ACEA: ' + c(d.layanan) + ' (' + c(d.kode) + ')',
        'Ada booking baru dari website.\n\n' + HEADERS.map((h, i) => h + ': ' + row[i]).join('\n') +
        '\n\nBuka spreadsheet untuk detailnya.');
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return ContentService.createTextOutput('Endpoint booking ACEA aktif'); }
