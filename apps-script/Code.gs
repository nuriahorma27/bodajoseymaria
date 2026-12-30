/**
 * Guarda las confirmaciones de la web en una hoja de Google Sheets.
 *
 * Instalación (una sola vez):
 *  1. Crea una hoja de cálculo de Google nueva.
 *  2. Extensiones > Apps Script, pega este archivo y guarda.
 *  3. Implementar > Nueva implementación > Tipo: Aplicación web.
 *     Ejecutar como: Yo. Quién tiene acceso: Cualquiera.
 *  4. Copia la URL resultante en la constante FORM_ENDPOINT de index.html.
 *
 * Crea automáticamente dos pestañas: «Asistencia» y «Canciones».
 */
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var now = new Date();
  var nombre = (d.nombre || '') + ' ' + (d.apellidos || '');

  sheet_(ss, 'Asistencia', ['Fecha', 'Nombre', 'Apellidos', 'Dirección', 'Asiste', 'Acompañante',
    'Nombre acompañante', 'Apellidos acompañante', 'Alergias', 'Alergias acompañante',
    'Autobús', 'Autobús acompañante'])
    .appendRow([now, d.nombre, d.apellidos, d.direccion, d.asistencia, d.acompanante,
      d['nombre-acompanante'], d['apellidos-acompanante'], d.alergias, d['alergias-acompanante'],
      d.bus, d['bus-acompanante']]);

  if (d.cancion && String(d.cancion).trim()) {
    sheet_(ss, 'Canciones', ['Fecha', 'Invitado', 'Canción'])
      .appendRow([now, nombre.trim(), d.cancion]);
  }
  return ContentService.createTextOutput('ok');
}

function sheet_(ss, name, headers) {
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.setFrozenRows(1);
  }
  return sh;
}
