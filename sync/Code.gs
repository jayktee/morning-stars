// Morning Stars sync: paste this whole file into your Google Sheet's Apps Script editor
// (Extensions > Apps Script), then deploy it as a web app. See SYNC.md for the steps.
//
// Each row of the "data" tab holds one piece of the app's data:
//   A: key (for example "kids" or "day:<kid>:<date>")   B: the data as JSON (empty = deleted)   C: when it was saved

var SHEET_NAME = 'data';

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// The app asks for everything saved after `since`.
function doGet(e) {
  var since = Number((e && e.parameter && e.parameter.since) || 0);
  var values = sheet_().getDataRange().getValues();
  var rows = [];
  values.forEach(function (r) {
    if (r[0] && Number(r[2]) > since) {
      rows.push({ key: String(r[0]), json: r[1] === '' ? null : String(r[1]), updated: Number(r[2]) });
    }
  });
  return out_({ ok: true, rows: rows });
}

// The app sends the pieces that changed on that device.
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var body = JSON.parse(e.postData.contents);
    var sh = sheet_();
    var values = sh.getDataRange().getValues();
    var index = {};
    values.forEach(function (r, i) { if (r[0]) index[String(r[0])] = i + 1; });
    var t = Date.now();
    (body.rows || []).forEach(function (row) {
      var key = String(row.key);
      if (!/^(kids|pin|checkin|day:[a-z0-9]+:\d{4}-\d{2}-\d{2})$/.test(key)) return;
      var json = row.json === null ? '' : String(row.json);
      if (json.length > 45000) return;
      var vals = [[key, json, t]];
      if (index[key]) {
        sh.getRange(index[key], 1, 1, 3).setNumberFormat('@').setValues(vals);
      } else {
        var r = sh.getLastRow() + 1;
        sh.getRange(r, 1, 1, 3).setNumberFormat('@').setValues(vals);
        index[key] = r;
      }
    });
    return out_({ ok: true, updated: t });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
