// Menú de consola de la ventanilla.
// Autor: Victoria Barrón Jade Zoé  

const readline = require("readline/promises");
const { validarTurno } = require("./reglas");

function hoy() {
  return new Date().toISOString().slice(0, 10);
}

function horaActual() {
  return new Date().toTimeString().slice(0, 5);
}

async function iniciarMenu(datos) {
  const cola = datos.cola;
  const mapa = datos.mapa;
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const inscripciones = []; 
  let turno = 0;
  let opcion = "";

  try {
    while (opcion !== "0") {
      console.log("\n=== VENTANILLA · INSCRIPCIONES ===");
      console.log("1) Tomar turno");
      console.log("2) Atender siguiente");
      console.log("3) Ver cola");
      console.log("4) Ver inscripciones abiertas");
      console.log("0) Salir");
      opcion = (await rl.question("Elige una opción: ")).trim();

      if (opcion === "1") {

        const matricula = (await rl.question("Matrícula del alumno: ")).trim();
        const r = validarTurno(cola, mapa, matricula);
        if (r.ok === false) {
          console.log("✘ " + r.mensaje);
        } else {
          turno = turno + 1;
          cola.encolar({ matricula: matricula, turno: turno, hora: horaActual() });
          console.log("✔ Turno " + turno + " asignado a " + matricula + ". Alumnos en espera: " + cola.tamano + ".");
        }

      } else if (opcion === "2") {

        if (cola.estaVacia()) {
          console.log("✘ No hay alumnos en la cola.");
        } else {
          const alumno = cola.desencolar();
          inscripciones.push({ matricula: alumno.matricula, turno: alumno.turno, fecha: hoy(), estado: "Abierta" });
          console.log("✔ Atendiendo turno " + alumno.turno + ": " + alumno.matricula + ". Inscripción abierta.");
        }

      } else if (opcion === "3") {

        if (cola.estaVacia()) {
          console.log("La cola está vacía.");
        } else {
          console.log("Cola actual (el primero es el siguiente en ser atendido):");
          const lista = cola.aArreglo();
          for (let i = 0; i < lista.length; i++) {
            console.log("  " + (i + 1) + ". Turno " + lista[i].turno + " · " + lista[i].matricula + " · " + lista[i].hora);
          }
        }

      } else if (opcion === "4") {

        if (inscripciones.length === 0) {
          console.log("No hay inscripciones abiertas.");
        } else {
          for (let i = 0; i < inscripciones.length; i++) {
            const ins = inscripciones[i];
            console.log("  " + ins.fecha + " · Turno " + ins.turno + " · " + ins.matricula + " · " + ins.estado);
          }
        }

      } else if (opcion === "0") {
        console.log("Hasta luego.");

      } else {
        console.log("✘ Opción no válida.");
      }
    }
  } catch (error) {
    
  }
  rl.close();
}

module.exports = { iniciarMenu };