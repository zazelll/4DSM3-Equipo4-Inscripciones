// Estructura de datos: COLA hecha con nodos (sin usar push/shift de arreglos).
// Autor: ESCRIBE AQUÍ TU NOMBRE

// Un nodo es una "cajita": guarda un dato y apunta al nodo que va detrás.
class Nodo {
  constructor(dato) {
    this.dato = dato;
    this.siguiente = null;
  }
}

// La cola es una fila: el primero que llega es el primero que sale.
class Cola {
  constructor() {
    this.frente = null; // el primero de la fila
    this.final = null;  // el último de la fila
    this.tamano = 0;    // cuántos hay formados
  }

  // ¿La fila está vacía?
  estaVacia() {
    if (this.frente === null) {
      return true;
    }
    return false;
  }

  // Un alumno llega y se forma al final de la fila
  encolar(dato) {
    const nodo = new Nodo(dato);
    if (this.estaVacia()) {
      this.frente = nodo;           // es el único, así que también es el primero
    } else {
      this.final.siguiente = nodo;  // se engancha detrás del último
    }
    this.final = nodo;
    this.tamano = this.tamano + 1;
  }

  // Se atiende al primero de la fila y se saca
  desencolar() {
    if (this.estaVacia()) {
      return null;
    }
    const dato = this.frente.dato;
    this.frente = this.frente.siguiente; // ahora el primero es el que seguía
    if (this.frente === null) {
      this.final = null;                 // la fila quedó vacía
    }
    this.tamano = this.tamano - 1;
    return dato;
  }

  // Ver quién sigue sin sacarlo
  verPrimero() {
    if (this.estaVacia()) {
      return null;
    }
    return this.frente.dato;
  }

  // Pasa la fila a un arreglo, solo para poder mostrarla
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
