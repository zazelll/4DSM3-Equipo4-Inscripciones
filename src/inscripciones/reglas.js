// Reglas de negocio de la ventanilla.
// Autor: ESCRIBE AQUÍ TU NOMBRE

const CUPO_PRACTICA = 25; // RN-C04

// RN-C01: la matrícula tiene exactamente 10 dígitos
function validarMatricula(m) {
  let soloNumeros = true;
  for (let i = 0; i < m.length; i++) {
    if (m[i] < "0" || m[i] > "9") {
      soloNumeros = false;
    }
  }
  if (m.length !== 10 || soloNumeros === false) {
    return { ok: false, mensaje: "La matrícula debe tener exactamente 10 dígitos numéricos (RN-C01)." };
  }
  return { ok: true, mensaje: "" };
}

// ¿Ya está formado ese alumno? (true = sí, false = no)
function estaEnCola(cola, m) {
  const lista = cola.aArreglo();
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].matricula === m) {
      return true;
    }
  }
  return false;
}

// RN-C06: alumno con adeudo de material no puede inscribirse (true = tiene adeudo)
function tieneAdeudo(mapa, m) {
  const registro = mapa.get(m);
  if (registro === undefined) {
    return false; // no aparece en el servicio, no tiene adeudo registrado
  }
  if (registro.adeudo_material === "S") {
    return true;
  }
  return false;
}

// Junta las reglas antes de dejar tomar turno
function validarTurno(cola, mapa, matricula) {
  const v = validarMatricula(matricula);
  if (v.ok === false) {
    return v;
  }
  if (estaEnCola(cola, matricula)) {
    return { ok: false, mensaje: "Ese alumno ya está formado en la cola." };
  }
  if (tieneAdeudo(mapa, matricula)) {
    const monto = mapa.get(matricula).monto_adeudo;
    return { ok: false, mensaje: "El alumno tiene adeudo de material (monto: " + monto + "). No puede inscribirse (RN-C06)." };
  }
  return { ok: true, mensaje: "" };
}

// RN-C05 y RN-C04: al inscribir a una práctica, con la lista que hay en el servidor
function validarPractica(inscritos, matricula, practicaId) {
  let cuantos = 0;
  for (let i = 0; i < inscritos.length; i++) {
    if (inscritos[i].practica_id === practicaId) {
      cuantos = cuantos + 1;
      if (inscritos[i].matricula === matricula) {
        return { ok: false, mensaje: "El alumno ya está inscrito a la práctica " + practicaId + " (RN-C05)." };
      }
    }
  }
  if (cuantos >= CUPO_PRACTICA) {
    return { ok: false, mensaje: "La práctica " + practicaId + " no tiene cupo: " + cuantos + " de " + CUPO_PRACTICA + " (RN-C04)." };
  }
  return { ok: true, mensaje: "" };
}

module.exports = { CUPO_PRACTICA, validarMatricula, estaEnCola, tieneAdeudo, validarTurno, validarPractica };
