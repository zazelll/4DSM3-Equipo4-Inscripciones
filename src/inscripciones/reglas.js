// Reglas de negocio de la ventanilla.
// Autor: Montoya García Azael Jesús 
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


function estaEnCola(cola, m) {
  const lista = cola.aArreglo();
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].matricula === m) {
      return true;
    }
  }
  return false;
}
function tieneAdeudo(mapa, m) {
  const registro = mapa.get(m);
  if (registro === undefined) {
    return false; 
  }
  if (registro.adeudo_material === "S") {
    return true;
  }
  return false;
}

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

module.exports = { validarMatricula, estaEnCola, tieneAdeudo, validarTurno };