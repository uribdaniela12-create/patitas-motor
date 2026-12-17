const Nodo = require("./Nodo");
module.exports = class Cola {
  frente = null;
  final = null;
  n = 0;
  estaVacia() {
    return this.n === 0;
  }
  tamanio() {
    return this.n;
  }
  verFrente() {
    return this.frente?.dato ?? null;
  }
  encolar(d) {
    const nodo = new Nodo(d);
    if (this.final) this.final.siguiente = nodo;
    else this.frente = nodo;
    this.final = nodo;
    this.n++;
  }
  desencolar() {
    if (!this.frente) return null;
    const d = this.frente.dato;
    this.frente = this.frente.siguiente;
    if (!this.frente) this.final = null;
    this.n--;
    return d;
  }
};
