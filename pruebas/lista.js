const Lista = require("../src/estructuras/ListaEnlazada"),
  assert = require("node:assert/strict");
function validar(l, a) {
  assert.deepEqual(l.aArreglo(), a);
  assert.equal(l.cabeza?.dato, a[0]);
  assert.equal(l.cola?.dato, a.at(-1));
  assert.equal(l.obtenerTamanio(), a.length);
  assert.equal(l.estaVacia(), !a.length);
  assert.equal(l.cola?.siguiente ?? null, null);
}
for (const inicio of [true, false]) {
  const l = new Lista(),
    a = [];
  for (const d of [1, 2, 3]) {
    if (inicio) {
      l.agregarAlInicio(d);
      a.unshift(d);
    } else {
      l.agregarAlFinal(d);
      a.push(d);
    }
    validar(l, a);
  }
}
