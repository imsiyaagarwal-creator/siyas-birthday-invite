function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Siya’s birthday party')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function saveRsvp(d) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName('RSVPs');
  if (!sheet) {
    sheet = ss.insertSheet('RSVPs');
    sheet.appendRow(['Received', 'Friend', 'Parent', 'Phone', 'People', 'Dietary needs']);
    sheet.setFrozenRows(1);
  }
  // The apostrophe stops typed text being run as a formula
  const safe = v => "'" + String(v || '').slice(0, 300);
  sheet.appendRow([new Date(), safe(d.friend), safe(d.parent), safe(d.phone),
    Number(d.people) || 1, safe(d.diet || 'None')]);
}
