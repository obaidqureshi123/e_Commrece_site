function doPost(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Orders') || ss.insertSheet('Orders');
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Order ID', 'Date', 'Name', 'Phone', 'City', 'Address', 'Note', 'Items', 'Total (Rs.)']);
  }
  var d = JSON.parse(e.postData.contents);
  sheet.appendRow([d.orderId, d.date, d.name, d.phone, d.city, d.address, d.note, d.items, d.total]);
  return ContentService.createTextOutput('OK');
}
