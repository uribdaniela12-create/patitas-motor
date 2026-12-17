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
  encontrar(fn) {
    for (let n = this.cabeza; n; n = n.siguiente) if (fn(n.dato)) return n;
    return null;
  }
  buscar(fn) {
    return this.encontrar(fn)?.dato ?? null;
  }
  insertarDespuesDe(fn, d) {
    const previo = this.encontrar(fn);
    if (!previo) return false;
    const n = new Nodo(d);
    n.siguiente = previo.siguiente;
    previo.siguiente = n;
    if (!n.siguiente) this.cola = n;
    this.tamanio++;
    return true;
  }
  eliminar(fn) {
    let previo = null;
    for (let n = this.cabeza; n; n = n.siguiente) {
      if (fn(n.dato)) {
        if (previo) previo.siguiente = n.siguiente;
        else this.cabeza = n.siguiente;
        if (this.cola === n) this.cola = previo;
        this.tamanio--;
        return n.dato;
      }
      previo = n;
    }
    return null;
  }
};
