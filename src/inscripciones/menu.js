// Menú de consola de la ventanilla.
// Autor: Solís Arteaga Thamara


const readline = require("readline/promises");
const { validarTurno, tieneAdeudo, CUPO_PRACTICA } = require("./reglas");
const { leerResultados } = require("./servicio");
const { obtenerAlumno } = require("./alumnos");
const { leerInscritos } = require("./inscritos");
const { leerSolicitudes, unirInscritosYPendientes, servicio } = require("./solicitudes");
const { PRACTICAS, existePractica, armarInscripcion } = require("./inscripcion");
const { evaluarInscripcionEnTaller } = require("./ListaLigada");

let turno = 0; // cuántos turnos se han dado

function horaActual() {
  return new Date().toTimeString().slice(0, 5);
}

// OPCIÓN 1: tomar turno
async function tomarTurno(rl, cola, mapa, alumnos) {
  const matricula = (await rl.question("Matrícula del alumno: ")).trim();

  
  const r = validarTurno(cola, mapa, matricula);
  if (r.ok === false) {
    console.log("✘ " + r.mensaje);
    return;
  }


  try {
    const alumno = await obtenerAlumno(alumnos, matricula);
    if (alumno === null) {
      console.log("✘ La matrícula no está registrada en el catálogo de alumnos.");
      return;
    }

    turno = turno + 1;
    cola.encolar({ matricula: matricula, nombre: alumno.nombre, grupo: alumno.grupo, turno: turno, hora: horaActual() });
    console.log("✔ Turno " + turno + " asignado a " + alumno.nombre + " (" + matricula + "). Alumnos en espera: " + cola.tamano + ".");
  } catch (error) {
    console.log("✘ No se pudo consultar el catálogo de alumnos (" + error.message + ").");
  }
}

// OPCIÓN 2: atender al primero y dejar su inscripción como solicitud
async function atenderSiguiente(rl, cola, mapa) {
  if (cola.estaVacia()) {
    console.log("✘ No hay alumnos en la cola.");
    return;
  }

  const alumno = cola.verPrimero(); 
  console.log("Atendiendo a: " + alumno.nombre + " (" + alumno.matricula + ")");
  const practicaId = (await rl.question("Práctica (PR-01 a PR-05): ")).trim().toUpperCase();

  if (existePractica(practicaId) === false) {
    console.log("✘ La práctica " + practicaId + " no existe. El alumno sigue en la cola.");
    return;
  }

  try {
    let adeudos = mapa instanceof Map ? mapa : new Map();
    try {
      const nuevos = await leerResultados();
      if (nuevos && nuevos.mapa) {
        adeudos = nuevos.mapa;
      }
    } catch (error) {
      console.log("⚠ Aviso: no se pudo actualizar el servicio de adeudos (" + error.message + "). El programa continúa.");
      if (adeudos.size === 0) {
        console.log("✘ No hay datos de adeudos para comprobar. El alumno sigue en la cola.");
        return;
      }
    }

    // RN-C06: un alumno con adeudo de material no se inscribe
    if (tieneAdeudo(adeudos, alumno.matricula)) {
      console.log("✘ El alumno tiene adeudo de material. No puede inscribirse (RN-C06). El alumno sigue en la cola.");
      return;
    }

    const actuales = await leerInscritos();
    const solicitudes = await leerSolicitudes("inscripciones");
    const todos = unirInscritosYPendientes(actuales.lista, solicitudes);

    const evalTaller = evaluarInscripcionEnTaller({
      practicasIds: Object.keys(PRACTICAS),
      cupoMaximo: CUPO_PRACTICA,
      registrosCombinados: todos,
      mapaAdeudos: adeudos,
      tieneAdeudoFn: tieneAdeudo,
      matricula: alumno.matricula,
      practicaId: practicaId
    });

    if (evalTaller.ok === false) {
      console.log("✘ " + evalTaller.mensaje + " El alumno sigue en la cola.");
      return;
    }

    const inscripcion = armarInscripcion(alumno, practicaId);
    const resp = await servicio.crear("inscritos_practicas", inscripcion.folio_inscripcion, inscripcion);
    evalTaller.listaTaller.agregar(inscripcion);
    cola.desencolar();

    console.log("✔ Turno " + alumno.turno + " atendido. Solicitud " + resp.folio + " dejada (" + resp.estado + "): " + inscripcion.folio_inscripcion);
    console.log("  " + inscripcion.nombre + " · " + inscripcion.practica_id + " · " + inscripcion.laboratorio + " · " + inscripcion.fecha);
    console.log("  La bitácora (Equipo 2) la aplicará.");
  } catch (error) {
    console.log("✘ No se pudo dejar la solicitud (" + error.message + "). El alumno sigue en la cola.");
  }
}

// OPCIÓN 3: ver la cola
function verCola(cola) {
  if (cola.estaVacia()) {
    console.log("La cola está vacía.");
    return;
  }
  console.log("Cola actual (el primero es el siguiente en ser atendido):");
  const lista = cola.aArreglo();
  for (let i = 0; i < lista.length; i++) {
    console.log("  " + (i + 1) + ". Turno " + lista[i].turno + " · " + lista[i].nombre + " · " + lista[i].matricula + " · " + lista[i].hora);
  }
}

async function verInscritos(rl) {
  const matricula = (await rl.question("Matrícula (Enter para ver todos): ")).trim();
  try {
    const r = await leerInscritos(matricula);
    console.log("Inscripciones encontradas: " + r.lista.length);
    for (let i = 0; i < r.lista.length; i++) {
      const x = r.lista[i];
      console.log("  " + x.folio_inscripcion + " · " + x.nombre + " · " + x.laboratorio + " · " + x.fecha);
    }
  } catch (error) {
    console.log("✘ No se pudo leer el servicio (" + error.message + ").");
  }
}

async function iniciarMenu(datos) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  let opcion = "";

  try {
    while (opcion !== "0") {
      console.log("\n=== VENTANILLA · INSCRIPCIONES ===");
      console.log("1) Tomar turno");
      console.log("2) Atender siguiente");
      console.log("3) Ver cola");
      console.log("4) Ver inscritos guardados");
      console.log("0) Salir");
      opcion = (await rl.question("Elige una opción: ")).trim();

      if (opcion === "1") {
        await tomarTurno(rl, datos.cola, datos.mapa, datos.alumnos);
      } else if (opcion === "2") {
        await atenderSiguiente(rl, datos.cola, datos.mapa);
      } else if (opcion === "3") {
        verCola(datos.cola);
      } else if (opcion === "4") {
        await verInscritos(rl);
      } else if (opcion === "0") {
        console.log("Hasta luego.");
      } else {
        console.log("✘ Opción no válida.");
      }
    }
  } catch (error) {
    console.error("✘ Error en el menú (" + error.message + ").");
  }
  rl.close();
}

module.exports = { iniciarMenu };