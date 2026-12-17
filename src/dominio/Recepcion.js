const Cola = require("../estructuras/Cola");
module.exports = class Recepcion {
  urgencias = new Cola();
  generales = new Cola();
  registrarLlegada(t) {
    (t.urgente ? this.urgencias : this.generales).encolar(t);
  }
  llamarSiguiente() {
    const t = this.urgencias.desencolar() ?? this.generales.desencolar();
    if (!t) console.log("Sala vacía");
    return t;
  }
};
