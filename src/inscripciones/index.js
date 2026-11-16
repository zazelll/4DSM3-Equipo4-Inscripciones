// Punto de entrada del módulo Inscripciones. Ejecutar: node src/inscripciones/index.js
const { Cola } = require("./Cola");
const { leerResultados } = require("./servicio");
const { iniciarMenu } = require("./menu");

async function main() {
  let mapa = new Map();
  try {
    const r = await leerResultados();
    mapa = r.mapa;
    console.log(`Servicio listo: ${r.total} registros de resultados_practicas.`);
  } catch (e) {
    console.log(` No se pudo leer el servicio (${e.message}).`);
    console.log("  El programa sigue, pero no se puede comprobar el adeudo de material.");
  }
  await iniciarMenu({ cola: new Cola(), mapa });
}

main();