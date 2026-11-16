// Menú de consola de la ventanilla.
// Autor: Solís Arteaga Thamara

const readline = require("readline/promises");
const { validarTurno } = require("./reglas");

function hoy() {
  return new Date().toISOString().slice(0, 10); // AAAA-MM-DD (RN-C08)
}

async function iniciarMenu({ cola, mapa }) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const inscripciones = []; // inscripciones abiertas (la lista ligada será HU-C05, sprint 2)
  let turno = 0;

  try {
    while (true) {
      console.log("\n=== VENTANILLA · INSCRIPCIONES ===");
      console.log("1) Tomar turno");
      console.log("2) Atender siguiente");
      console.log("3) Ver cola");
      console.log("4) Ver inscripciones abiertas");
      console.log("0) Salir");
      const opcion = (await rl.question("Elige una opción: ")).trim();

      if (opcion === "1") {
        const matricula = (await rl.question("Matrícula del alumno: ")).trim();
        const r = validarTurno(cola, mapa, matricula);
        if (!r.ok) {
          console.log("✘ " + r.mensaje);
        } else {
          turno++;
          cola.encolar({ matricula, turno, hora: new Date().toTimeString().slice(0, 5) });
          console.log(`✔ Turno ${turno} asignado a ${matricula}. Alumnos en espera: ${cola.tamano}.`);
        }
      } else if (opcion === "2") {
        if (cola.estaVacia()) {
          console.log("✘ No hay alumnos en la cola.");
        } else {
          const alumno = cola.desencolar();
          inscripciones.push({ matricula: alumno.matricula, turno: alumno.turno, fecha: hoy(), estado: "Abierta" });
          console.log(`✔ Atendiendo turno ${alumno.turno}: ${alumno.matricula}. Inscripción abierta.`);
        }
      } else if (opcion === "3") {
        if (cola.estaVacia()) {
          console.log("La cola está vacía.");
        } else {
          console.log("Cola actual (el primero es el siguiente en ser atendido):");
          cola.aArreglo().forEach((a, i) => console.log(`  ${i + 1}. Turno ${a.turno} · ${a.matricula} · ${a.hora}`));
        }
      } else if (opcion === "4") {
        if (inscripciones.length === 0) console.log("No hay inscripciones abiertas.");
        else inscripciones.forEach((i) => console.log(`  ${i.fecha} · Turno ${i.turno} · ${i.matricula} · ${i.estado}`));
      } else if (opcion === "0") {
        console.log("Hasta luego.");
        break;
      } else {
        console.log("✘ Opción no válida.");
      }
    }
  } catch (e) {
    // entrada cerrada (Ctrl+D / Ctrl+C): salir sin error
  } finally {
    rl.close();
  }
}

module.exports = { iniciarMenu };