// Pruebas automáticas (no necesitan internet). Ejecutar: node src/inscripciones/pruebas.js
const assert = require("node:assert");
const { Cola } = require("./Cola");
const { validarMatricula, estaEnCola, tieneAdeudo, validarTurno } = require("./reglas");

let n = 0;
function prueba(nombre, fn) { fn(); n++; console.log("✔", nombre); }

const mapa = new Map([
  ["2526160001", { matricula: "2526160001", adeudo_material: "N", monto_adeudo: 0 }],
  ["2526160002", { matricula: "2526160002", adeudo_material: "S", monto_adeudo: 150 }],
]);

prueba("Criterio 1: cada alumno se encola", () => {
  const c = new Cola();
  c.encolar({ matricula: "2526160001" });
  assert.strictEqual(c.tamano, 1);
  assert.strictEqual(c.verPrimero().matricula, "2526160001");
});
prueba("Criterio 2: atender saca al primero que llegó", () => {
  const c = new Cola();
  ["A", "B", "C"].forEach((m) => c.encolar({ matricula: m }));
  assert.strictEqual(c.desencolar().matricula, "A");
  assert.strictEqual(c.desencolar().matricula, "B");
  assert.strictEqual(c.tamano, 1);
});
prueba("Atender con cola vacía no se rompe", () => {
  assert.strictEqual(new Cola().desencolar(), null);
});
prueba("Cola vuelve a funcionar tras vaciarse", () => {
  const c = new Cola();
  c.encolar({ matricula: "A" }); c.desencolar(); c.encolar({ matricula: "B" });
  assert.strictEqual(c.verPrimero().matricula, "B");
});
prueba("RN-C01: matrícula válida e inválidas", () => {
  assert.ok(validarMatricula("2526160001").ok);
  assert.ok(!validarMatricula("12345").ok);
  assert.ok(!validarMatricula("25261600AB").ok);
  assert.ok(!validarMatricula("").ok);
});
prueba("No se repite alumno en la cola", () => {
  const c = new Cola();
  c.encolar({ matricula: "2526160001" });
  assert.ok(estaEnCola(c, "2526160001"));
  assert.ok(!validarTurno(c, mapa, "2526160001").ok);
});
prueba("RN-C06: adeudo se rechaza", () => {
  assert.ok(tieneAdeudo(mapa, "2526160002"));
  assert.ok(!validarTurno(new Cola(), mapa, "2526160002").ok);
});
prueba("Alumno válido sin adeudo pasa", () => {
  assert.ok(validarTurno(new Cola(), mapa, "2526160001").ok);
});
console.log(`\n${n} pruebas pasaron.`);