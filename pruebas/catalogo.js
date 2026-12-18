const {
    catalogo: c,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango,
  } = require("../src/dominio/catalogo"),
  a = require("node:assert/strict");
for (const [nombre, precio] of [
  ["Consulta general", 60000],
  ["Examen ocular", 80000],
  ["Ausente", null],
]) {
  a.equal(buscarServicio(c, nombre)?.precio ?? null, precio);
  a.equal(
    rutaDeServicio(c, nombre)?.at(-1) ?? null,
    nombre === "Ausente" ? null : nombre,
  );
  a.equal(serviciosEnRango(c, precio, precio).length, precio ? 1 : 0);
}
a.equal(precioPaquete(c.subcategorias[1]), 702000);
