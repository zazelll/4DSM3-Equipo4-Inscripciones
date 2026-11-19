// Consume y publica el servicio inscritos_practicas (la clave es el folio).
// Autor: ESCRIBE AQUÍ TU NOMBRE

const URL_INSCRITOS = "https://servicios-proyecto-ed.vercel.app/api/v1/inscritos_practicas";

// GET: trae las inscripciones guardadas. Si das una matrícula, solo las de ese alumno
async function leerInscritos(matricula) {
  let url = URL_INSCRITOS;
  if (matricula !== undefined && matricula !== "") {
    url = url + "?matricula=" + matricula;
  }
  const respuesta = await fetch(url);
  if (respuesta.ok === false) {
    throw new Error("El servicio de inscritos respondió con estado " + respuesta.status);
  }
  const json = await respuesta.json();
  return { total: json.total, lista: json.datos };
}

// POST: guarda UNA inscripción (un objeto solo, nunca "datos", para no borrar la lista)
async function publicarInscripcion(inscripcion) {
  const respuesta = await fetch(URL_INSCRITOS, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(inscripcion)
  });
  if (respuesta.ok === false) {
    const detalle = await respuesta.text();
    throw new Error("El servidor respondió " + respuesta.status + " " + detalle);
  }
  return await respuesta.json();
}

// DELETE: borra una inscripción por su folio (sirve para limpiar las pruebas)
async function borrarInscripcion(folio) {
  const respuesta = await fetch(URL_INSCRITOS + "/" + folio, { method: "DELETE" });
  return respuesta.ok;
}

module.exports = { URL_INSCRITOS, leerInscritos, publicarInscripcion, borrarInscripcion };

// Si ejecutas este archivo directo: node src/inscripciones/inscritos.js [folio]
if (require.main === module) {
  async function demo() {
    try {
      const r = await leerInscritos();
      console.log("Inscripciones recibidas:", r.total);
      let folio = process.argv[2];
      if (folio === undefined) {
        folio = r.lista[0].folio_inscripcion;
      }
      let encontrada;
      for (let i = 0; i < r.lista.length; i++) {
        if (r.lista[i].folio_inscripcion === folio) {
          encontrada = r.lista[i];
        }
      }
      console.log("Folio buscado:", folio);
      console.log("Inscripción:", encontrada || "No encontrada");
    } catch (error) {
      console.error("Error al leer el servicio:", error.message);
    }
  }
  demo();
}
