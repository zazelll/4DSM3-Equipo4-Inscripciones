// Punto de entrada del módulo Inscripciones. Ejecutar: node src/inscripciones/index.js
// Autor: Montoya García Azael Jesús
// Autor: Ávila Cruz Ian Alexander
const { Cola } = require("./Cola");
const { leerResultados } = require("./servicio");
const { leerAlumnos } = require("./alumnos");
const { iniciarMenu } = require("./menu");

async function main() {
  let mapa = new Map();    
  let alumnos = new Map();  

  try {
    const resultado = await leerResultados();
    mapa = resultado.mapa;
    console.log("Servicio listo: " + resultado.total + " registros de resultados_practicas.");
  } catch (error) {
    console.log(" No se pudo leer resultados_practicas (" + error.message + ").");
    console.log("  El programa sigue, pero no se puede comprobar el adeudo de material.");
  }

  try {
    const resultado = await leerAlumnos();
    alumnos = resultado.mapa;
    console.log("Catálogo listo: " + resultado.total + " alumnos registrados.");
  } catch (error) {
    console.log(" No se pudo leer el catálogo de alumnos (" + error.message + ").");
    console.log("  Se buscará cada alumno en el servidor al tomar turno.");
  }

  await iniciarMenu({ cola: new Cola(), mapa: mapa, alumnos: alumnos });
}

main();
