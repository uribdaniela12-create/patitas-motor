const Lista = require("../estructuras/ListaEnlazada");
module.exports = class RegistroClinico {
  historiales = new Map();
  registrarAtencion(m, a) {
    if (!this.historiales.has(m)) this.historiales.set(m, new Lista());
    this.historiales.get(m).agregarAlFinal(a);
  }
};
