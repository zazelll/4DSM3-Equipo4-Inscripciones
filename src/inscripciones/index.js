// Punto de entrada del módulo Inscripciones. Ejecutar: node src/inscripciones/index.js
// Autor: Ávila Cruz Ian Alexander 
const { Cola } = require("./Cola");
const { leerResultados } = require("./servicio");
const { iniciarMenu } = require("./menu");

async function main() {
  let mapa = new Map();
  try {
    const resultado = await leerResultados();
    mapa = resultado.mapa;
    console.log("Servicio listo: " + resultado.total + " registros de resultados_practicas.");
  } catch (error) {
    console.log(" No se pudo leer el servicio (" + error.message + ").");
    console.log("  El programa sigue, pero no se puede comprobar el adeudo de material.");
  }
  const cola = new Cola();
  await iniciarMenu({ cola: cola, mapa: mapa });
}

main();