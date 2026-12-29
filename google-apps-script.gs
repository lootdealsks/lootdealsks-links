// ============================================================
//  Loot Deals KS — email collector for Google Sheets
//  Setup (one time, ~3 minutes):
//  1. Open your "Loot Deals KS — Email Leads" Google Sheet.
//  2. Extensions → Apps Script. Delete any existing code,
//     paste this whole file, and Save.
//  3. Deploy → New deployment → type: Web app.
//       Execute as: Me
//       Who has access: Anyone
//     Deploy, authorize, and copy the Web app URL
//     (https://script.google.com/macros/s/.../exec).
//  4. Paste that URL into emailEndpoint in data.js on GitHub.
//  Every email unlock then appears as a new row in the sheet.
// ============================================================

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var p = (e && e.parameter) || {};
    // Anti-spam: honeypot field must be empty (bots fill it),
    // and a human needs at least ~1.5s to type an email.
    if (String(p.hp || '') !== '') return json({ ok: true });
    var elapsed = Number(p.elapsed || 99999);
    if (elapsed < 1500) return json({ ok: true });
    var email = String(p.email || '').trim().toLowerCase();
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return json({ ok: false, error: 'invalid email' });
    }
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Email', 'Reel', 'Reel title', 'Source']);
      sheet.getRange(1, 1, 1, 5).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }
    // Skip duplicates: same email unlocking again adds no new row.
    var existing = sheet.getRange(2, 2, Math.max(sheet.getLastRow() - 1, 1), 1)
      .getValues().map(function (r) { return String(r[0]).toLowerCase(); });
    // Rate limit: at most 60 new signups per hour, so a spam flood
    // can't fill the sheet.
    var hourAgo = Date.now() - 3600000;
    var stamps = sheet.getLastRow() > 1
      ? sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues() : [];
    var recent = stamps.filter(function (r) {
      return r[0] instanceof Date && r[0].getTime() > hourAgo;
    }).length;
    if (recent >= 60) return json({ ok: true });
    if (existing.indexOf(email) === -1) {
      sheet.appendRow([new Date(), email, p.reel || '', p.reelTitle || '', p.source || 'lootdealsks-links']);
    }
    return json({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json({ ok: true, service: 'lootdealsks email collector' });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
