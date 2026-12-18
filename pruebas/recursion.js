const Lista = require("../src/estructuras/ListaEnlazada"),
  a = require("node:assert/strict");
for (const l of require("../src/reporte").cargar().historiales.values()) {
  a.equal(l.tamanioRecursivo(), l.tamanio);
  a.equal(
    l.costoTotalRecursivo(),
    l.aArreglo().reduce((s, d) => s + d.costo, 0),
  );
  const fn = (d) => d.costo > 50000;
  a.equal(l.buscar(fn), l.buscarRecursivo(fn));
  const r = [];
  l.imprimirAlReves((d) => r.push(d));
  a.deepEqual(r, l.aArreglo().reverse());
}
const larga = new Lista();
for (let i = 0; i < 100000; i++) larga.agregarAlFinal({ costo: i });
try {
  console.log(larga.tamanioRecursivo());
} catch (e) {
  if (!(e instanceof RangeError)) throw e;
  console.log("100000 nodos:", e.name);
}
