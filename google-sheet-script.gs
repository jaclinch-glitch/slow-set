/**
 * Slow Set → Google Sheet copy.
 * Paste this whole file into Extensions > Apps Script in your Google Sheet, then deploy it as a web app.
 * The app sends its full history each time. This script rewrites three tabs: Sets, Sessions, Machines.
 * If a copy would ever have fewer rows than the Sheet already has, the old tab is kept as a dated copy first,
 * so nothing in the Sheet is lost.
 */
function doGet() {
  return reply_({ ok: true, app: 'slow-set' });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var payload = JSON.parse(e.postData.contents);
    if (!payload || payload.app !== 'slow-set' || !payload.tabs) {
      return reply_({ ok: false, error: 'not a Slow Set copy' });
    }
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    payload.tabs.forEach(function (tab) { writeTab_(ss, tab.name, tab.header, tab.rows); });
    return reply_({ ok: true, at: new Date().toISOString() });
  } catch (err) {
    return reply_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function writeTab_(ss, name, header, rows) {
  var sheet = ss.getSheetByName(name) || ss.insertSheet(name);
  var oldRows = Math.max(0, sheet.getLastRow() - 1);
  if (rows.length < oldRows) {
    var stamp = Utilities.formatDate(new Date(), ss.getSpreadsheetTimeZone(), 'yyyy-MM-dd HHmm');
    sheet.copyTo(ss).setName(name + ' (kept ' + stamp + ')');
  }
  sheet.clearContents();
  sheet.getRange(1, 1, 1, header.length).setValues([header]).setFontWeight('bold');
  if (rows.length) sheet.getRange(2, 1, rows.length, header.length).setValues(rows);
  sheet.setFrozenRows(1);
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
