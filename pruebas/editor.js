const Editor = require("../src/dominio/Editor"),
  Registro = require("../src/dominio/RegistroClinico"),
  assert = require("node:assert/strict");
const e = new Editor(new Registro());
function verificar(s) {
  assert.equal(e.datos("Lola").join(""), s);
}
e.agregar("Lola", "A");
verificar("A");
e.agregar("Lola", "B");
verificar("AB");
e.eliminar("Lola", (x) => x === "A");
verificar("B");
e.deshacer();
verificar("AB");
e.deshacer();
verificar("A");
e.rehacer();
verificar("AB");
e.agregar("Lola", "C");
verificar("ABC");
assert.equal(e.rehacer(), false);
verificar("ABC");
