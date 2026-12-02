const CONFIG = {
  DATA_SHEET: 'Data Dinas',
  FOLDER_NAME: 'Dokumentasi Perjalanan Dinas',
  DEFAULT_NAME: 'Hanis Siddiq'
};

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Bukti Perjalanan Dinas')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(CONFIG.DATA_SHEET);
  if (!sh) sh = ss.insertSheet(CONFIG.DATA_SHEET);
  if (sh.getLastRow() === 0) {
    sh.appendRow(['ID','Waktu Input','Nama','Tujuan','Nomor ST','Tanggal Mulai','Tanggal Selesai','Durasi (hari)','START File ID','IN File ID','OUT File ID','END File ID']);
    sh.setFrozenRows(1);
    sh.getRange(1,1,1,12).setFontWeight('bold').setBackground('#243247').setFontColor('#ffffff');
  }
  let folder;
  const it = DriveApp.getFoldersByName(CONFIG.FOLDER_NAME);
  folder = it.hasNext() ? it.next() : DriveApp.createFolder(CONFIG.FOLDER_NAME);
  PropertiesService.getScriptProperties().setProperty('PHOTO_FOLDER_ID', folder.getId());
  return {spreadsheet:ss.getUrl(), folder:folder.getUrl()};
}

function saveTrip(data) {
  if (!data || !data.name || !data.destination || !data.stNumber || !data.startDate || !data.endDate) {
    throw new Error('Lengkapi seluruh data perjalanan.');
  }
  const start = new Date(data.startDate + 'T00:00:00');
  const end = new Date(data.endDate + 'T00:00:00');
  if (isNaN(start) || isNaN(end) || end < start) throw new Error('Tanggal selesai tidak boleh lebih awal dari tanggal mulai.');
  const photos = data.photos || {};
  ['START','IN','OUT','END'].forEach(k => {
    if (!photos[k] || !photos[k].base64) throw new Error('Foto ' + k + ' wajib diunggah.');
  });
  const folderId = PropertiesService.getScriptProperties().getProperty('PHOTO_FOLDER_ID');
  if (!folderId) setup();
  const folder = DriveApp.getFolderById(PropertiesService.getScriptProperties().getProperty('PHOTO_FOLDER_ID'));
  const id = Utilities.getUuid();
  const fileIds = {};
  ['START','IN','OUT','END'].forEach(k => {
    const p = photos[k];
    const bytes = Utilities.base64Decode(p.base64);
    const blob = Utilities.newBlob(bytes, p.mimeType || 'image/jpeg', id + '_' + k + '_' + (p.name || 'foto.jpg'));
    const file = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    fileIds[k] = file.getId();
  });
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(CONFIG.DATA_SHEET);
  if (!sh) { setup(); sh = ss.getSheetByName(CONFIG.DATA_SHEET); }
  const days = Math.floor((end - start) / 86400000) + 1;
  sh.appendRow([id,new Date(),data.name,data.destination,data.stNumber,start,end,days,fileIds.START,fileIds.IN,fileIds.OUT,fileIds.END]);
  return {id:id, message:'Data perjalanan berhasil disimpan.'};
}

function listTrips() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.DATA_SHEET);
  if (!sh || sh.getLastRow() < 2) return [];
  const rows = sh.getRange(2,1,sh.getLastRow()-1,12).getValues();
  return rows.reverse().map(r => ({
    id:r[0], name:r[2], destination:r[3], stNumber:r[4],
    startDate:Utilities.formatDate(new Date(r[5]), Session.getScriptTimeZone(), 'dd MMM yyyy'),
    endDate:Utilities.formatDate(new Date(r[6]), Session.getScriptTimeZone(), 'dd MMM yyyy'),
    days:r[7]
  }));
}

function createTripExportSpreadsheet_(id) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.DATA_SHEET);
  if (!sh) throw new Error('Sheet Data Dinas tidak ditemukan.');
  const rows = sh.getDataRange().getValues();
  const r = rows.find((x,i) => i > 0 && x[0] === id);
  if (!r) throw new Error('Data perjalanan tidak ditemukan.');
  const tz = Session.getScriptTimeZone();
  const start = new Date(r[5]), end = new Date(r[6]);

  const tmp = SpreadsheetApp.create('Bukti Dinas - ' + r[2] + ' - ' + r[4]);

  // Berikan akses download kepada siapa pun yang memiliki link
  const tmpFile = DriveApp.getFileById(tmp.getId());

  tmpFile.setSharing(
    DriveApp.Access.ANYONE_WITH_LINK,
    DriveApp.Permission.VIEW
  );

  const detail = tmp.getSheets()[0];
  detail.setName('Bukti Perjalanan');
  // 1. Kolom A (Kolom 1) -> Lebar 110 px
  detail.setColumnWidth(1, 110); 

  // 2. Kolom B sampai Kolom J (Kolom 2 hingga 10) -> Lebar 82 px
  detail.setColumnWidths(2, 9, 82); 

  // 3. Kolom D (Kolom 4) -> Lebar 60 px (atau sesuaikan)
  detail.setColumnWidth(4, 60); 

  // 4. Kolom E (Kolom 5) -> Dibuat lebih kecil (misal: 45 px)
  detail.setColumnWidth(5, 45); 

  // 5. Baris 1 dan 2 -> Tinggi 28 px
  detail.setRowHeights(1, 2, 28);

  detail.getRange('A1:I1').merge().setValue('BUKTI PERJALANAN DINAS').setFontSize(16).setFontWeight('bold').setHorizontalAlignment('center').setBackground('#243247').setFontColor('#ffffff');
  detail.getRange('A2:I2').merge().setValue('PEGAWAI PEMERINTAH NON PEGAWAI NEGERI (PPNPN)').setFontWeight('bold').setHorizontalAlignment('center');
  // detail.getRange('A4:C7').setValues([
  //   ['Nama',':',r[2]],['Tujuan',':',r[3]],['Lama Dinas',':',Utilities.formatDate(start,tz,'dd MMMM yyyy')+' s.d '+Utilities.formatDate(end,tz,'dd MMMM yyyy')+' ('+r[7]+' hari)'],['Nomor ST',':',r[4]]
  // ]);

detail.getRange('A4:A7').setValues([
  ['Nama'],
  ['Tujuan'],
  ['Lama Dinas'],
  ['Nomor ST']
]);

// detail.getRange('B4:C7').mergeAcross();

detail.getRange('B4').setValue(': ' + r[2]);

detail.getRange('B5').setValue(': ' + r[3]);

detail.getRange('B6').setValue(
  ': ' +
  Utilities.formatDate(start, tz, 'dd MMMM yyyy') +
  ' s.d ' +
  Utilities.formatDate(end, tz, 'dd MMMM yyyy') +
  ' (' + r[7] + ' hari)'
);

detail.getRange('B7').setValue(': ' + r[4]);

detail.getRange('A4:C7')
  .setFontSize(11)
  .setVerticalAlignment('middle');

detail.getRange('A4:A7').setFontWeight('bold');


  detail.getRange('A4:C7').setFontSize(11);
  detail.getRange('A10:C10').merge().setValue('START').setFontWeight('bold').setHorizontalAlignment('center');
  detail.getRange('F10:H10').merge().setValue('IN').setFontWeight('bold').setHorizontalAlignment('center');
  detail.getRange('A27:C27').merge().setValue('OUT').setFontWeight('bold').setHorizontalAlignment('center');
  detail.getRange('F27:H27').merge().setValue('END').setFontWeight('bold').setHorizontalAlignment('center');
  detail.getRange('A9:C9').merge().setValue('Tanggal: '+Utilities.formatDate(start,tz,'dd MMMM yyyy')+' (Start)');
  detail.getRange('F9:H9').merge().setValue('Tanggal: '+Utilities.formatDate(start,tz,'dd MMMM yyyy')+' (In)');
  detail.getRange('A26:C26').merge().setValue('Tanggal: '+Utilities.formatDate(end,tz,'dd MMMM yyyy')+' (Out)');
  detail.getRange('F26:H26').merge().setValue('Tanggal: '+Utilities.formatDate(end,tz,'dd MMMM yyyy')+' (End)');
  const photoCells = [{key:'START',row:11,col:1},{key:'IN',row:11,col:6},{key:'OUT',row:28,col:1},{key:'END',row:28,col:6}];
  photoCells.forEach(p => {
    const blob = DriveApp.getFileById(r[8+['START','IN','OUT','END'].indexOf(p.key)]).getBlob();
    const img = detail.insertImage(blob,p.col,p.row);
    img.setWidth(235).setHeight(300);
  });
  detail.setRowHeights(10,14,22);
  detail.setRowHeights(25,14,22);
  detail.getRange('A1:H38').setVerticalAlignment('middle');
  detail.setFrozenRows(2);
  const summary = tmp.insertSheet('Data');
  summary.appendRow(['Nama','Tujuan','Nomor ST','Tanggal Mulai','Tanggal Selesai','Durasi (hari)']);
  summary.appendRow([r[2],r[3],r[4],start,end,r[7]]);
  summary.getRange('A1:F1').setFontWeight('bold').setBackground('#243247').setFontColor('#ffffff');
  summary.autoResizeColumns(1,6);
  SpreadsheetApp.flush();

  return {
    spreadsheet: tmp,
    row: r,
    folder: DriveApp.getFolderById(
      PropertiesService.getScriptProperties().getProperty('PHOTO_FOLDER_ID')
    )
  };
}

function exportTrip(id) {
  const exportData = createTripExportSpreadsheet_(id);
  const tmp = exportData.spreadsheet;
  const r = exportData.row;
  const outFolder = exportData.folder;

  const url = 'https://www.googleapis.com/drive/v3/files/' + tmp.getId() +
    '/export?mimeType=application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

  const response = UrlFetchApp.fetch(url, {
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
    muteHttpExceptions: true
  });

  if (response.getResponseCode() !== 200) {
    DriveApp.getFileById(tmp.getId()).setTrashed(true);
    throw new Error('Gagal membuat Excel: ' + response.getContentText());
  }

  const excelName = 'Bukti_Dinas_' + r[2] + '_' + r[4] + '.xlsx';
  const file = outFolder.createFile(response.getBlob().setName(excelName));

  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  DriveApp.getFileById(tmp.getId()).setTrashed(true);

  return {
    id: file.getId(),
    url: 'https://drive.google.com/uc?export=download&id=' + file.getId(),
    name: file.getName()
  };
}

function exportTripPdf(id) {
  const exportData = createTripExportSpreadsheet_(id);
  const tmp = exportData.spreadsheet;
  const r = exportData.row;
  const outFolder = exportData.folder;

  // Ekspor hanya sheet "Bukti Perjalanan", bukan sheet ringkasan Data.
  const detailSheet = tmp.getSheetByName('Bukti Perjalanan');
  const pdfUrl = 'https://docs.google.com/spreadsheets/d/' + tmp.getId() +
    '/export?format=pdf' +
    '&gid=' + detailSheet.getSheetId() +
    '&size=A4' +
    '&portrait=false' +
    '&fitw=true' +
    '&scale=4' +
    '&sheetnames=false' +
    '&printtitle=false' +
    '&pagenumbers=false' +
    '&gridlines=false' +
    '&fzr=false' +
    '&top_margin=0.30' +
    '&bottom_margin=0.30' +
    '&left_margin=0.30' +
    '&right_margin=0.30';

  const response = UrlFetchApp.fetch(pdfUrl, {
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
    muteHttpExceptions: true
  });

  if (response.getResponseCode() !== 200) {
    DriveApp.getFileById(tmp.getId()).setTrashed(true);
    throw new Error('Gagal membuat PDF: ' + response.getContentText());
  }

  const pdfName = 'Bukti_Dinas_' + r[2] + '_' + r[4] + '.pdf';
  const file = outFolder.createFile(response.getBlob().setName(pdfName));

  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  DriveApp.getFileById(tmp.getId()).setTrashed(true);

  return {
    id: file.getId(),
    url: 'https://drive.google.com/uc?export=download&id=' + file.getId(),
    name: file.getName()
  };
}

