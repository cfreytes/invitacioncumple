/**
 * Las Claras · formulario del cumple
 * Guarda cada respuesta en la planilla y suma a la persona como invitada
 * al evento de Google Calendar (Google le manda la invitación por mail).
 *
 * Pasos (detallados en el README):
 *  1. Crear una Google Sheet → Extensiones → Apps Script → pegar este código.
 *  2. En "Servicios" (+) agregar "Google Calendar API".
 *  3. Ejecutar la función crearEvento() una sola vez y aceptar permisos.
 *  4. Implementar → Nueva implementación → App web
 *     (Ejecutar como: yo · Quién tiene acceso: cualquier persona).
 *  5. Copiar la URL y pegarla en SCRIPT_URL dentro de index.html.
 */

const CALENDARIO = 'primary';
const ZONA = 'America/Argentina/Cordoba';

const EVENTO = {
  summary: 'Cumple 28 de Clara 🎉',
  location: 'Gregorio Vélez 4280, Córdoba, Argentina',
  description:
    '¡Todas las Claras te esperan!\n\n' +
    '📅 Sábado 16 de enero\n' +
    '🕗 Desde las 20 hs (medio que a la hora que quieras), con algo para comer\n' +
    '📍 Gregorio Vélez 4280\n\n' +
    'Varias Claras en una Clara. 💛',
  start: { dateTime: '2027-01-16T20:00:00-03:00', timeZone: ZONA },
  end:   { dateTime: '2027-01-17T04:00:00-03:00', timeZone: ZONA },
  guestsCanSeeOtherGuests: false, // nadie ve los mails de los demás
  guestsCanInviteOthers: false,
};

/** Ejecutar UNA sola vez. Crea el evento y guarda su ID. */
function crearEvento() {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty('EVENT_ID')) {
    Logger.log('El evento ya existe: ' + props.getProperty('EVENT_ID'));
    return;
  }
  const ev = Calendar.Events.insert(EVENTO, CALENDARIO);
  props.setProperty('EVENT_ID', ev.id);
  Logger.log('Evento creado: ' + ev.htmlLink);
}

/** Recibe el formulario de la página. */
function doPost(e) {
  const p = (e && e.parameter) || {};
  const nombre = String(p.nombre || '').trim().slice(0, 100);
  const email = String(p.email || '').trim().toLowerCase().slice(0, 200);
  const asistencia = String(p.asistencia || '').trim();
  const mensaje = String(p.mensaje || '').trim().slice(0, 500);

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    hoja().appendRow([new Date(), nombre, email, asistencia, mensaje]);

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (emailValido && asistencia !== 'no') {
      invitar(email, nombre);
    }
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function invitar(email, nombre) {
  const id = PropertiesService.getScriptProperties().getProperty('EVENT_ID');
  if (!id) throw new Error('Falta ejecutar crearEvento()');
  const ev = Calendar.Events.get(CALENDARIO, id);
  const invitados = ev.attendees || [];
  if (invitados.some(a => (a.email || '').toLowerCase() === email)) return;
  invitados.push({ email: email, displayName: nombre });
  Calendar.Events.patch({ attendees: invitados }, CALENDARIO, id, { sendUpdates: 'all' });
}

function hoja() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('Respuestas');
  if (!sh) {
    sh = ss.insertSheet('Respuestas');
    sh.appendRow(['Fecha', 'Nombre', 'Mail', '¿Viene?', 'Mensaje']);
    sh.setFrozenRows(1);
  }
  return sh;
}

/** Para probar sin la página: Ejecutar → probar() (usá tu propio mail). */
function probar() {
  doPost({ parameter: { nombre: 'Prueba', email: Session.getActiveUser().getEmail(), asistencia: 'si', mensaje: 'test' } });
}
