const a = require("node:assert/strict");
function prueba(nombre, fn) {
  try {
    fn();
    console.log("OK", nombre);
  } catch (e) {
    console.error("FALLA", nombre, e);
    process.exitCode = 1;
  }
}
for (const archivo of [
  "nodos",
  "lista",
  "cola",
  "editor",
  "catalogo",
  "recursion",
])
  prueba(archivo, () => require("./" + archivo));
prueba("pila", () => {
  const Pila = require("../src/estructuras/Pila"),
    p = new Pila();
  a.equal(p.desapilar(), null);
  p.apilar(1);
  p.apilar(2);
  a.equal(p.verTope(), 2);
  a.equal(p.desapilar(), 2);
  a.equal(p.tamanio(), 1);
});
prueba("recepción", () => {
  const R = require("../src/dominio/Recepcion");
  a.equal(new R().llamarSiguiente(), null);
  const s = require("../src/simulacion"),
    t = s.simular();
  a.deepEqual(
    t.map((x) => x.espera),
    [0, 10, 15, 0, 75, 80, 80],
  );
  const r = s.registrar(t);
  a.equal(r.historiales.get("Lola").tamanio, 3);
  a.equal(r.historiales.get("Toby").tamanio, 4);
});
