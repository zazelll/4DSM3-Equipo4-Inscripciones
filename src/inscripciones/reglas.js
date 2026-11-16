// Reglas de negocio de la ventanilla.
// Autor reglas de matrícula y repetidos: Montoya García Azael Jesús
// Autor regla de adeudo: Montoya García Azael Jesús

// RN-C01: la matrícula tiene exactamente 10 dígitos
function validarMatricula(m) {
  if (!/^\d{10}$/.test(m)) {
    return { ok: false, mensaje: "La matrícula debe tener exactamente 10 dígitos numéricos (RN-C01)." };
  }
  return { ok: true, mensaje: "" };
}

// ¿Ya está formado ese alumno?
function estaEnCola(cola, m) {
  return cola.aArreglo().some((a) => a.matricula === m);
}

// RN-C06: alumno con adeudo de material no puede inscribirse
function tieneAdeudo(mapa, m) {
  const r = mapa.get(m);
  return !!r && r.adeudo_material === "S";
}

// Junta todas las reglas antes de dejar tomar turno
function validarTurno(cola, mapa, matricula) {
  const v = validarMatricula(matricula);
  if (!v.ok) return v;

  if (estaEnCola(cola, matricula)) {
    return { ok: false, mensaje: "Ese alumno ya está formado en la cola." };
  }
  if (tieneAdeudo(mapa, matricula)) {
    const monto = mapa.get(matricula).monto_adeudo;
    return { ok: false, mensaje: `El alumno tiene adeudo de material (monto: ${monto}). No puede inscribirse (RN-C06).` };
  }
  return { ok: true, mensaje: "" };
}

module.exports = { validarMatricula, estaEnCola, tieneAdeudo, validarTurno };