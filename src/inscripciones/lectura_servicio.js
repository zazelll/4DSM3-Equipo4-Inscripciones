// Lectura de /api/v1/inscritos_practicas en un diccionario (Map) por folio_inscripcion
// Autor: Victoria Barrón Jade Zoé
const URL_INSCRITOS = "https://servicios-proyecto-ed.vercel.app/api/v1/inscritos_practicas";
const FOLIO_BUSCADO = "INS-2526160001-PR-03";

async function leerInscritosDiccionario() {
  const respuesta = await fetch(URL_INSCRITOS);
  if (!respuesta.ok) {
    throw new Error(`Error al consultar el servicio: HTTP ${respuesta.status}`);
  }

  const json = await respuesta.json();
  const lista = Array.isArray(json.datos) ? json.datos : [];

  const diccionarioInscritos = new Map();
  for (const registro of lista) {
    if (registro && registro.folio_inscripcion) {
      diccionarioInscritos.set(String(registro.folio_inscripcion).trim(), registro);
    }
  }

  console.log("Total de registros recibidos:", json.total ?? lista.length);
  console.log("Folios en diccionario:", diccionarioInscritos.size);
  console.log(
    "Registro buscado (" + FOLIO_BUSCADO + "):",
    diccionarioInscritos.get(FOLIO_BUSCADO) || "No encontrado"
  );
}

leerInscritosDiccionario().catch((err) => console.error(err.message));