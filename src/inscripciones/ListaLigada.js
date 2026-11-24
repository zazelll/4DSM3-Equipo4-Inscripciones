// Autor: Montoya García Azael Jesús
// Autor: Ávila Cruz Ian Alexander
// Autor: Solís Arteaga Thamara

class NodoLista {
  constructor(valor, siguiente = null) {
    this.valor = valor;
    this.siguiente = siguiente;
  }
}

class ListaLigada {
  constructor() {
    this.cabeza = null;
    this.tamano = 0;
  }

  agregar(valor) {
    const nuevo = new NodoLista(valor, null);
    if (!this.cabeza) {
      this.cabeza = nuevo;
    } else {
      let actual = this.cabeza;
      while (actual.siguiente) {
        actual = actual.siguiente;
      }
      actual.siguiente = nuevo;
    }
    this.tamano++;
    return nuevo;
  }

  contar() {
    return this.tamano;
  }

  existeMatricula(matricula) {
    const objetivo = String(matricula).trim();
    let actual = this.cabeza;
    while (actual) {
      if (String(actual.valor.matricula).trim() === objetivo) {
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  aArreglo() {
    const resultado = [];
    let actual = this.cabeza;
    while (actual) {
      resultado.push(actual.valor);
      actual = actual.siguiente;
    }
    return resultado;
  }
}

// Crea una lista ligada independiente por cada taller/práctica (ej. PR-01..PR-05)
// y la puebla con los inscritos ya guardados o solicitudes pendientes no deshechas.
function construirListasPorTaller(practicasIds, registrosInscritos) {
  const listasPorTaller = new Map();

  for (let i = 0; i < practicasIds.length; i++) {
    listasPorTaller.set(practicasIds[i], new ListaLigada());
  }

  const base = Array.isArray(registrosInscritos) ? registrosInscritos : [];
  for (let i = 0; i < base.length; i++) {
    const reg = base[i];
    const tallerId = reg.practica_id;
    if (!listasPorTaller.has(tallerId)) {
      listasPorTaller.set(tallerId, new ListaLigada());
    }
    const lista = listasPorTaller.get(tallerId);
    if (!lista.existeMatricula(reg.matricula)) {
      lista.agregar(reg);
    }
  }

  return listasPorTaller;
}

function evaluarInscripcionEnTaller({
  practicasIds,
  cupoMaximo,
  registrosCombinados,
  mapaAdeudos,
  tieneAdeudoFn,
  matricula,
  practicaId
}) {
  const mat = String(matricula || "").trim();
  const tallerId = String(practicaId || "").trim();
  const listasPorTaller = construirListasPorTaller(practicasIds, registrosCombinados);
  const listaTaller = listasPorTaller.get(tallerId);

  if (!listaTaller) {
    return {
      ok: false,
      mensaje: "Taller/práctica no encontrada.",
      listasPorTaller,
      listaTaller: null
    };
  }

  const bloqueadoPorAdeudo =
    typeof tieneAdeudoFn === "function"
      ? Boolean(tieneAdeudoFn(mapaAdeudos, mat))
      : false;

  if (bloqueadoPorAdeudo) {
    return {
      ok: false,
      mensaje: "El alumno tiene adeudo de material. No puede inscribirse (RN-C06).",
      listasPorTaller,
      listaTaller
    };
  }

  if (listaTaller.existeMatricula(mat)) {
    return {
      ok: false,
      mensaje: "El alumno ya está inscrito en este taller (RN-C05).",
      listasPorTaller,
      listaTaller
    };
  }

  if (listaTaller.contar() >= cupoMaximo) {
    return {
      ok: false,
      mensaje: "El cupo del taller (" + cupoMaximo + ") ya está completo (RN-C04).",
      listasPorTaller,
      listaTaller
    };
  }

  return { ok: true, mensaje: "OK", listasPorTaller, listaTaller };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    NodoLista,
    ListaLigada,
    construirListasPorTaller,
    evaluarInscripcionEnTaller
  };
}