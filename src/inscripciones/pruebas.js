// Pruebas automáticas (no necesitan internet). Ejecutar: node src/inscripciones/pruebas.js
// Autor: Montoya García Azael Jesús 
const { Cola } = require("./Cola");
const { validarMatricula, estaEnCola, tieneAdeudo, validarTurno } = require("./reglas");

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

// Prueba 1
const c1 = new Cola();
c1.encolar({ matricula: "2526160001" });
probar("Criterio 1: cada alumno se encola", c1.tamano === 1 && c1.verPrimero().matricula === "2526160001");

// Prueba 2
const c2 = new Cola();
c2.encolar({ matricula: "A" });
c2.encolar({ matricula: "B" });
c2.encolar({ matricula: "C" });
const primero = c2.desencolar();
const segundo = c2.desencolar();
probar("Criterio 2: atender saca al primero que llegó", primero.matricula === "A" && segundo.matricula === "B" && c2.tamano === 1);

// Prueba 3
probar("Atender con cola vacía no se rompe", new Cola().desencolar() === null);

// Prueba 4
const c4 = new Cola();
c4.encolar({ matricula: "A" });
c4.desencolar();
c4.encolar({ matricula: "B" });
probar("Cola vuelve a funcionar tras vaciarse", c4.verPrimero().matricula === "B");

// Prueba 5
probar("RN-C01: matrícula válida e inválidas",
  validarMatricula("2526160001").ok === true &&
  validarMatricula("12345").ok === false &&
  validarMatricula("25261600AB").ok === false &&
  validarMatricula("").ok === false);

// Prueba 6
const c6 = new Cola();
c6.encolar({ matricula: "2526160001" });
probar("No se repite alumno en la cola", estaEnCola(c6, "2526160001") === true && validarTurno(c6, mapa, "2526160001").ok === false);

// Prueba 7
probar("RN-C06: adeudo se rechaza", tieneAdeudo(mapa, "2526160002") === true && validarTurno(new Cola(), mapa, "2526160002").ok === false);

// Prueba 8
probar("Alumno válido sin adeudo pasa", validarTurno(new Cola(), mapa, "2526160001").ok === true);

console.log("\n" + pasaron + " pruebas pasaron.");