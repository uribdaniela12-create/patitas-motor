const Nodo = require("./Nodo");
module.exports = class ListaEnlazada {
  cabeza = null;
  cola = null;
  tamanio = 0;
  estaVacia() {
    return !this.cabeza;
  }
  obtenerTamanio() {
    return this.tamanio;
  }
  agregarAlInicio(d) {
    const n = new Nodo(d);
    n.siguiente = this.cabeza;
    this.cabeza = n;
    if (!this.cola) this.cola = n;
    this.tamanio++;
  }
  agregarAlFinal(d) {
    const n = new Nodo(d);
    if (this.cola) this.cola.siguiente = n;
    else this.cabeza = n;
    this.cola = n;
    this.tamanio++;
  }
  recorrer(fn) {
    for (let n = this.cabeza; n; n = n.siguiente) fn(n.dato);
  }
  aArreglo() {
    const a = [];
    this.recorrer((d) => a.push(d));
    return a;
  }
};
