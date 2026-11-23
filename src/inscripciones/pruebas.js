// Pruebas automáticas (no necesitan internet). Ejecutar: node src/inscripciones/pruebas.js
// Autor:Victoria Barrón Jade Zoé
const { Cola } = require("./Cola");
const { validarMatricula, estaEnCola, tieneAdeudo, validarTurno, validarPractica } = require("./reglas");
const { existePractica, armarInscripcion } = require("./inscripcion");

let pasaron = 0;

function probar(nombre, condicion) {
  if (condicion === true) {
    pasaron = pasaron + 1;
    console.log("✔", nombre);
  } else {
    console.log("✘ FALLÓ:", nombre);
  }
}

const mapa = new Map();
mapa.set("2526160001", { matricula: "2526160001", adeudo_material: "N", monto_adeudo: 0 });
mapa.set("2526160002", { matricula: "2526160002", adeudo_material: "S", monto_adeudo: 150 });

const c1 = new Cola();
c1.encolar({ matricula: "2526160001" });
probar("Criterio 1: cada alumno se encola", c1.tamano === 1 && c1.verPrimero().matricula === "2526160001");

const c2 = new Cola();
c2.encolar({ matricula: "A" });
c2.encolar({ matricula: "B" });
c2.encolar({ matricula: "C" });
const primero = c2.desencolar();
const segundo = c2.desencolar();
probar("Criterio 2: atender saca al primero que llegó", primero.matricula === "A" && segundo.matricula === "B" && c2.tamano === 1);

probar("Atender con cola vacía no se rompe", new Cola().desencolar() === null);

const c4 = new Cola();
c4.encolar({ matricula: "A" });
c4.desencolar();
c4.encolar({ matricula: "B" });
probar("Cola vuelve a funcionar tras vaciarse", c4.verPrimero().matricula === "B");

probar("RN-C01: matrícula válida e inválidas",
  validarMatricula("2526160001").ok === true &&
  validarMatricula("12345").ok === false &&
  validarMatricula("25261600AB").ok === false &&
  validarMatricula("").ok === false);

const c6 = new Cola();
c6.encolar({ matricula: "2526160001" });
probar("No se repite alumno en la cola", estaEnCola(c6, "2526160001") === true && validarTurno(c6, mapa, "2526160001").ok === false);

probar("RN-C06: adeudo se rechaza", tieneAdeudo(mapa, "2526160002") === true && validarTurno(new Cola(), mapa, "2526160002").ok === false);

probar("Alumno válido sin adeudo pasa", validarTurno(new Cola(), mapa, "2526160001").ok === true);

// --- Pruebas nuevas: inscripción a práctica ---
const inscritos = [{ matricula: "2526160001", practica_id: "PR-02" }];
probar("RN-C05: no repetir la misma práctica",
  validarPractica(inscritos, "2526160001", "PR-02").ok === false &&
  validarPractica(inscritos, "2526160001", "PR-03").ok === true);

const llenos = [];
for (let i = 0; i < 25; i++) {
  llenos.push({ matricula: "25261600" + (10 + i), practica_id: "PR-01" });
}
probar("RN-C04: cupo de 25 por práctica",
  validarPractica(llenos, "2526160099", "PR-01").ok === false &&
  validarPractica(llenos, "2526160099", "PR-02").ok === true);

const ins = armarInscripcion({ matricula: "2526160003", nombre: "María Ortiz Vargas", grupo: "4MEC1" }, "PR-03");
probar("Se arma la inscripción con folio, laboratorio y fecha",
  ins.folio_inscripcion === "INS-2526160003-PR-03" && ins.laboratorio === "LAB-QUIM" && ins.fecha === "2026-11-23");

probar("Solo existen las prácticas PR-01 a PR-05", existePractica("PR-05") === true && existePractica("PR-09") === false);

console.log("\n" + pasaron + " pruebas pasaron.");
