/**
 * Google Apps Script for the Electricity diagnostic quiz.
 *
 * Setup:
 * 1. Create a Google Sheet.
 * 2. Extensions → Apps Script, paste this entire file, Save.
 * 3. Deploy → New deployment → Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web App URL into quiz/index.html → GOOGLE_SCRIPT_URL
 * 5. Host index.html on GitHub Pages (or anywhere static).
 *
 * Each Finish click appends one row to the "Responses" sheet.
 */

const SHEET_NAME = 'Responses';

const HEADERS = [
  'timestamp',
  'name',
  'previousProgramme',
  'date',
  'scorePercent',
  'correct',
  'incorrect',
  'idk',
  'blank',
  'accuracyWhenAnswered',
  'band',
  'progressFilled',
  'progressTotal',
  'answersJson',
  'fullJson',
];

function doGet() {
  return ContentService
    .createTextOutput('Electricity quiz collector is running. Use POST from the quiz page.')
    .setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const sheet = getOrCreateSheet_();

    ensureHeaders_(sheet);

    const answersJson = data.answers
      ? (typeof data.answers === 'string' ? data.answers : JSON.stringify(data.answers))
      : '';

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name || '',
      data.previousProgramme || '',
      data.date || '',
      data.scorePercent !== undefined && data.scorePercent !== null ? data.scorePercent : '',
      data.correct !== undefined && data.correct !== null ? data.correct : '',
      data.incorrect !== undefined && data.incorrect !== null ? data.incorrect : '',
      data.idk !== undefined && data.idk !== null ? data.idk : '',
      data.blank !== undefined && data.blank !== null ? data.blank : '',
      data.accuracyWhenAnswered !== undefined && data.accuracyWhenAnswered !== null ? data.accuracyWhenAnswered : '',
      data.band || '',
      data.progressFilled !== undefined && data.progressFilled !== null ? data.progressFilled : '',
      data.progressTotal !== undefined && data.progressTotal !== null ? data.progressTotal : '',
      answersJson,
      data.fullJson || JSON.stringify(data),
    ]);

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  return sheet;
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
