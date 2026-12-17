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
const l = new Lista();
function quitar(v, a) {
  const existe = l.aArreglo().includes(v);
  assert.equal(
    l.eliminar((x) => x === v),
    existe ? v : null,
  );
  validar(l, a);
}
quitar(1, []);
l.agregarAlInicio(1);
quitar(1, []);
for (const i of [1, 2, 3]) l.agregarAlFinal(i);
l.insertarDespuesDe((x) => x === 3, 4);
validar(l, [1, 2, 3, 4]);
quitar(9, [1, 2, 3, 4]);
quitar(2, [1, 3, 4]);
quitar(1, [3, 4]);
quitar(4, [3]);
assert.equal(
  l.buscar((x) => x === 3),
  3,
);
