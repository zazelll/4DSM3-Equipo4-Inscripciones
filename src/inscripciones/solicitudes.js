// Maneja solicitudes pendientes y bitácora (POST /solicitudes y GET /solicitudes).
// Autor: Montoya Garcia Azael Jesus

// Dirección propia (no se reutiliza BASE de servicio.js: en el navegador chocaban los nombres)
const URL_SOLICITUDES = "https://servicios-proyecto-ed.vercel.app/api/v1/solicitudes";

// El servidor exige el campo "accion" (error 422). Si /docs indica otro valor, cámbialo aquí.
const ACCION_CREAR = "crear";

async function leerSolicitudes(modulo = "inscripciones") {
  const url = URL_SOLICITUDES + "?modulo=" + encodeURIComponent(modulo);
  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    throw new Error("El servicio de solicitudes respondió con estado " + respuesta.status);
  }
  const json = await respuesta.json();
  const raw = Array.isArray(json.datos)
    ? json.datos
    : Array.isArray(json.solicitudes)
    ? json.solicitudes
    : Array.isArray(json)
    ? json
    : [];

  return raw
    .filter(function (item) {
      const estado = String(item.estado || item.status || "PENDIENTE").toUpperCase();
      return estado !== "DESHECHA" && estado !== "RECHAZADA" && estado !== "CANCELADA";
    })
    .map(function (item) {
      const payload = item.datos || item.payload || item.registro || item;
      return {
        ...payload,
        folio_inscripcion: payload.folio_inscripcion || item.clave || item.folio || "",
        matricula: payload.matricula || item.matricula || "",
        practica_id: payload.practica_id || item.practica_id || "",
        estado_solicitud: item.estado || item.status || "PENDIENTE"
      };
    });
}

function unirInscritosYPendientes(inscritosGuardados, solicitudesPendientes) {
  const mapa = new Map();
  const base = Array.isArray(inscritosGuardados) ? inscritosGuardados : [];
  const pend = Array.isArray(solicitudesPendientes) ? solicitudesPendientes : [];

  for (let i = 0; i < base.length; i++) {
    const item = base[i];
    const clave = item.folio_inscripcion || (String(item.matricula) + "-" + String(item.practica_id));
    mapa.set(clave, item);
  }

  for (let i = 0; i < pend.length; i++) {
    const item = pend[i];
    const clave = item.folio_inscripcion || (String(item.matricula) + "-" + String(item.practica_id));
    if (!mapa.has(clave)) {
      mapa.set(clave, item);
    }
  }

  return Array.from(mapa.values());
}

const servicio = {
  async crear(recurso, clave, datos) {
    const cuerpo = {
      modulo: "inscripciones",
      accion: ACCION_CREAR,
      recurso: recurso,
      clave: clave,
      datos: datos
    };

    const respuesta = await fetch(URL_SOLICITUDES, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cuerpo)
    });

    if (!respuesta.ok) {
      const detalle = await respuesta.text();
      throw new Error("El servicio de solicitudes respondió " + respuesta.status + " " + detalle);
    }

    const json = await respuesta.json();
    return {
      folio: json.folio || json.id || clave,
      estado: json.estado || json.status || "PENDIENTE",
      data: json
    };
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { leerSolicitudes, unirInscritosYPendientes, servicio };
}