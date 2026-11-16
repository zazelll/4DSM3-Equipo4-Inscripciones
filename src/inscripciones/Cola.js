// Estructura de datos: COLA hecha con nodos (sin usar push/shift de arreglos).
// Autor: Montoya García Azael Jesús

class Nodo {
  constructor(dato) {
    this.dato = dato;
    this.siguiente = null; // apunta al nodo que va detrás
  }
}

class Cola {
  constructor() {
    this.frente = null; // primero en salir
    this.final = null;  // último en llegar
    this.tamano = 0;
  }

  estaVacia() {
    return this.frente === null;
  }

  // Un alumno llega y se forma al final de la fila
  encolar(dato) {
    const nodo = new Nodo(dato);
    if (this.estaVacia()) {
      this.frente = nodo;
    } else {
      this.final.siguiente = nodo;
    }
    this.final = nodo;
    this.tamano++;
  }

  // Se atiende al primero de la fila (el que llegó antes)
  desencolar() {
    if (this.estaVacia()) return null;
    const dato = this.frente.dato;
    this.frente = this.frente.siguiente;
    if (this.frente === null) this.final = null;
    this.tamano--;
    return dato;
  }

  // Ver quién sigue sin sacarlo
  verPrimero() {
    return this.estaVacia() ? null : this.frente.dato;
  }

  // Convierte la fila a arreglo solo para mostrarla
  aArreglo() {
    const lista = [];
    let actual = this.frente;
    while (actual !== null) {
      lista.push(actual.dato);
      actual = actual.siguiente;
    }
    return lista;
  }
}

module.exports = { Nodo, Cola };