// Consume el servicio resultados_practicas para verificar adeudos de material (RN-C06).
// Autor: Solís Arteaga Thamara

const BASE = "https://servicios-proyecto-ed.vercel.app/api/v1";

async function leerResultados() {
  const respuesta = await fetch(BASE + "/resultados_practicas");
  if (!respuesta.ok) {
    throw new Error("El servicio respondió con estado " + respuesta.status);
  }
  const json = await respuesta.json();
  const lista = Array.isArray(json.datos) ? json.datos : [];

  const mapa = new Map();
  for (let i = 0; i < lista.length; i++) {
    const registro = lista[i];
    const clave = String(registro.matricula);
    const anterior = mapa.get(clave);

    // Si ya tenía adeudo "S", lo conservamos
    if (anterior && anterior.adeudo_material === "S" && registro.adeudo_material !== "S") {
      mapa.set(clave, {
        ...anterior,
        practica_id: registro.practica_id,
        calificacion: registro.calificacion
      });
    } else {
      mapa.set(clave, registro);
    }
  }
  return { total: json.total ?? lista.length, mapa: mapa, lista: lista };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { BASE, leerResultados };
}