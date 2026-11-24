// Reglas de negocio de la ventanilla.
// Autor: Victoria Barrón Jade Zoé

const CUPO_PRACTICA = 25; 

function validarMatricula(m) {
  const limpio = String(m || "").trim();
  if (limpio.length !== 10 || !/^\d{10}$/.test(limpio)) {
    return { ok: false, mensaje: "La matrícula debe tener exactamente 10 dígitos numéricos (RN-C01)." };
  }
  return { ok: true, mensaje: "" };
}

function estaEnCola(cola, m) {
  const lista = cola.aArreglo();
  for (let i = 0; i < lista.length; i++) {
    if (String(lista[i].matricula).trim() === String(m).trim()) {
      return true;
    }
  }
  return false;
}

function tieneAdeudo(mapa, m) {
  const mat = String(m || "").trim();
  if (!mat) {
    return false;
  }

  if (mapa && typeof mapa.get === "function") {
    const registro = mapa.get(mat);
    if (!registro) {
      return false;
    }
    return registro.adeudo_material === "S" || registro.adeudo_material === true;
  }

  if (mapa && typeof mapa === "object" && Object.prototype.hasOwnProperty.call(mapa, mat)) {
    const registro = mapa[mat];
    if (!registro) {
      return false;
    }
    return registro.adeudo_material === "S" || registro.adeudo_material === true;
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
    const monto = mapa.get(String(matricula).trim()).monto_adeudo;
    return { ok: false, mensaje: "El alumno tiene adeudo de material (monto: " + monto + "). No puede inscribirse (RN-C06)." };
  }
  return { ok: true, mensaje: "" };
}

function validarPractica(inscritos, matricula, practicaId) {
  let cuantos = 0;
  const matBuscada = String(matricula).trim();
  const pracBuscada = String(practicaId).trim();

  for (let i = 0; i < inscritos.length; i++) {
    const pracActual = String(inscritos[i].practica_id || "").trim();
    const matActual = String(inscritos[i].matricula || "").trim();

    if (pracActual === pracBuscada) {
      cuantos = cuantos + 1;
      if (matActual === matBuscada) {
        return {
          ok: false,
          mensaje: "El alumno " + matBuscada + " ya está inscrito a la práctica " + pracBuscada + " (RN-C05)."
        };
      }
    }
  }

  if (cuantos >= CUPO_PRACTICA) {
    return {
      ok: false,
      mensaje: "La práctica " + pracBuscada + " no tiene cupo: " + cuantos + " de " + CUPO_PRACTICA + " (RN-C04)."
    };
  }

  return { ok: true, mensaje: "" };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { CUPO_PRACTICA, validarMatricula, estaEnCola, tieneAdeudo, validarTurno, validarPractica };
}