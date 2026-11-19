// Consume y publica el servicio inscritos_practicas (la clave es el folio).
// Autor: Montoya García Azael Jesús

const URL_INSCRITOS = "https://servicios-proyecto-ed.vercel.app/api/v1/inscritos_practicas";

async function leerInscritos(matricula) {
  let url = URL_INSCRITOS;
  if (matricula !== undefined && matricula !== "") {
    url = url + "?matricula=" + encodeURIComponent(matricula);
  }
  const respuesta = await fetch(url);
  if (respuesta.ok === false) {
    throw new Error("El servicio de inscritos respondió con estado " + respuesta.status);
  }
  const json = await respuesta.json();
  const lista = Array.isArray(json.datos) ? json.datos : [];
  return { total: json.total ?? lista.length, lista: lista };
}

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

async function borrarInscripcion(folio) {
  const respuesta = await fetch(URL_INSCRITOS + "/" + encodeURIComponent(folio), { method: "DELETE" });
  return respuesta.ok;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { URL_INSCRITOS, leerInscritos, publicarInscripcion, borrarInscripcion };
}