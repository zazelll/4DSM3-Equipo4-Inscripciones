// Lee el servicio resultados_practicas y lo guarda en un diccionario (Map).
// Autor: ESCRIBE AQUÍ TU NOMBRE

const BASE = "https://servicios-proyecto-ed.vercel.app/api/v1";

// Pide los datos a internet y los guarda: matrícula -> registro
async function leerResultados() {
  const respuesta = await fetch(BASE + "/resultados_practicas");
  if (respuesta.ok === false) {
    throw new Error("El servicio respondió con estado " + respuesta.status);
  }
  const json = await respuesta.json();

  const mapa = new Map(); // el diccionario
  for (let i = 0; i < json.datos.length; i++) {
    const registro = json.datos[i];
    mapa.set(String(registro.matricula), registro); // clave = matrícula
  }
  return { total: json.total, mapa: mapa };
}

module.exports = { BASE, leerResultados };

// Esto solo corre si ejecutas este archivo directo: node src/inscripciones/servicio.js
// (Es la Actividad 1: mostrar el total y buscar un registro por matrícula)
if (require.main === module) {
  async function actividad1() {
    try {
      const resultado = await leerResultados();
      console.log("Registros recibidos:", resultado.total);

      // Si escribes una matrícula al ejecutar, usa esa; si no, la primera
      let clave = process.argv[2];
      if (clave === undefined) {
        clave = Array.from(resultado.mapa.keys())[0];
      }
      console.log("Matrícula buscada:", clave);

      const registro = resultado.mapa.get(clave);
      if (registro === undefined) {
        console.log("Registro: No encontrado");
      } else {
        console.log("Registro:", registro);
      }
    } catch (error) {
      console.error("Error al leer el servicio:", error.message);
    }
  }
  actividad1();
}
