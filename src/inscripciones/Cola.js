// Estructura de datos: COLA hecha con nodos (sin usar push/shift de arreglos).
// Autor: Ávila Cruz Ian Alexander


class Nodo {
  constructor(dato) {
    this.dato = dato;
    this.siguiente = null;
  }
}


class Cola {
  constructor() {
    this.frente = null; 
    this.final = null;  
    this.tamano = 0;    
  }

  
  estaVacia() {
    if (this.frente === null) {
      return true;
    }
    return false;
  }

  
  encolar(dato) {
    const nodo = new Nodo(dato);
    if (this.estaVacia()) {
      this.frente = nodo;           
    } else {
      this.final.siguiente = nodo;  
    }
    this.final = nodo;
    this.tamano = this.tamano + 1;
  }

  
  desencolar() {
    if (this.estaVacia()) {
      return null;
    }
    const dato = this.frente.dato;
    this.frente = this.frente.siguiente; 
    if (this.frente === null) {
      this.final = null;                 
    }
    this.tamano = this.tamano - 1;
    return dato;
  }

  
  verPrimero() {
    if (this.estaVacia()) {
      return null;
    }
    return this.frente.dato;
  }

  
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
