const Pila = require("../estructuras/Pila");
module.exports = class Editor {
  constructor(registro) {
    this.registro = registro;
  }
  hechos = new Pila();
  pendientes = new Pila();
  datos(m) {
    return this.registro.historiales.get(m)?.aArreglo() ?? null;
  }
  guardar(m, antes, tipo) {
    this.hechos.apilar({ m, antes, tipo, despues: this.datos(m) });
    this.pendientes = new Pila();
  }
  agregar(m, a) {
    const antes = this.datos(m);
    this.registro.registrarAtencion(m, a);
    this.guardar(m, antes, "agregar");
  }
  eliminar(m, fn) {
    const antes = this.datos(m);
    if (!antes || !this.registro.historiales.get(m).eliminar(fn)) return false;
    this.guardar(m, antes, "eliminar");
    return true;
  }
  mover(origen, destino, estado) {
    const paso = origen.desapilar();
    if (!paso) return false;
    const { m } = paso;
    this.registro.historiales.delete(m);
    if (paso[estado]) {
      const Lista = require("../estructuras/ListaEnlazada");
      this.registro.historiales.set(m, new Lista());
      for (const d of paso[estado]) this.registro.registrarAtencion(m, d);
    }
    destino.apilar(paso);
    return true;
  }
  deshacer() {
    return this.mover(this.hechos, this.pendientes, "antes");
  }
  rehacer() {
    return this.mover(this.pendientes, this.hechos, "despues");
  }
};
