/**
 * Kalyan Communication: website enquiries.
 * Saves each enquiry in this Google Sheet and sends an email about it.
 * Setup: paste into Extensions > Apps Script of the Sheet, run "setup" once, then deploy as a web app
 * (Execute as: Me, Who has access: Anyone) and put the web app address in script.js.
 *
 * @OnlyCurrentDoc
 */
const EMAIL_TO = 'info@kalyancommunication.com';
const SHEET_NAME = 'Enquiries';
const HEADINGS = ['Date and time', 'Name', 'Mobile', 'Service', 'Email', 'City', 'Message', 'Language', 'Consent given to', 'Email sent', 'Status'];
const MAX_IN_10_MINUTES = 40; // stops a flood of fake enquiries

/** Run this once by hand. It makes the sheet, asks for permission and sends a test email. */
function setup() {
  getSheet_();
  MailApp.sendEmail(EMAIL_TO, 'Website enquiry setup is working', 'New enquiries from www.kalyancommunication.com will arrive at this address.');
}

/** Opening the web app address in a browser shows this, so you can check that it is live. */
function doGet() {
  return ContentService.createTextOutput('Kalyan Communication enquiry service is running.');
}

/** The website form sends each enquiry here. */
function doPost(e) {
  try {
    const p = (e && e.parameter) || {};
    if (p.website) return reply_({ ok: true }); // hidden field that only bots fill in

    const q = {
      name: clean_(p.name, 80),
      phone: clean_(p.phone, 10),
      service: clean_(p.service, 80),
      email: clean_(p.email, 120),
      city: clean_(p.city, 80),
      message: clean_(p.message, 1000, true),
      lang: clean_(p.lang, 2),
      consent: clean_(p.consent, 500)
    };
    if (!q.name || !/^[6-9]\d{9}$/.test(q.phone) || !q.service || !q.consent) return reply_({ ok: false, error: 'invalid' });
    if (tooMany_()) return reply_({ ok: false, error: 'busy' });

    const when = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd-MM-yyyy HH:mm');
    const lock = LockService.getScriptLock();
    lock.waitLock(15000);
    let sheet, row;
    try {
      sheet = getSheet_();
      row = sheet.getLastRow() + 1;
      // A leading space and plain text format keep anything a visitor types from running as a formula
      const values = [when, q.name, q.phone, q.service, q.email, q.city, q.message, q.lang, q.consent, 'No', 'New']
        .map(function (v) { return /^[=+\-@]/.test(v) ? ' ' + v : v; });
      sheet.getRange(row, 1, 1, values.length).setNumberFormat('@').setValues([values]);
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }

    // The enquiry is already saved, so a mail problem must not fail it
    try {
      const mail = {
        to: EMAIL_TO,
        subject: 'New enquiry: ' + q.service + ' - ' + q.name,
        body: ['Name: ' + q.name, 'Mobile: +91 ' + q.phone, 'Service: ' + q.service, 'Email: ' + (q.email || '-'),
          'City: ' + (q.city || '-'), 'Message: ' + (q.message || '-'), 'Website language: ' + q.lang, 'Time: ' + when].join('\n')
      };
      if (/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(q.email)) mail.replyTo = q.email;
      MailApp.sendEmail(mail);
      sheet.getRange(row, HEADINGS.indexOf('Email sent') + 1).setValue('Yes');
    } catch (err) {
      console.error('Email not sent: ' + err);
    }
    return reply_({ ok: true });
  } catch (err) {
    console.error(err);
    return reply_({ ok: false, error: 'server' });
  }
}

function getSheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME, 0);
    sheet.getRange(1, 1, 1, HEADINGS.length).setValues([HEADINGS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function tooMany_() {
  const cache = CacheService.getScriptCache();
  const key = 'n' + Math.floor(Date.now() / 600000);
  const n = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(n), 900);
  return n > MAX_IN_10_MINUTES;
}

function clean_(value, max, keepLines) {
  const control = keepLines ? /[\u0000-\u0009\u000b-\u001f\u007f]/g : /[\u0000-\u001f\u007f]/g;
  return String(value || '').replace(control, ' ').trim().slice(0, max);
}

function reply_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
