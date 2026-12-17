const Nodo = require("./Nodo");
module.exports = class Pila {
  tope = null;
  n = 0;
  apilar(d) {
    const nodo = new Nodo(d);
    nodo.siguiente = this.tope;
    this.tope = nodo;
    this.n++;
  }
  desapilar() {
    if (!this.tope) return null;
    const d = this.tope.dato;
    this.tope = this.tope.siguiente;
    this.n--;
    return d;
  }
  estaVacia() {
    return !this.tope;
  }
  verTope() {
    return this.tope?.dato ?? null;
  }
  tamanio() {
    return this.n;
  }
};
