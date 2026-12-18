function categoria(nombre, precios = {}, subcategorias = []) {
  return {
    nombre,
    servicios: Object.entries(precios).map(([nombre, precio]) => ({
      nombre,
      precio,
    })),
    subcategorias,
  };
}
const especializada = categoria("Especializada", {
  Dermatología: 110000,
  Cardiología: 130000,
});
const catalogo = categoria("Patitas", {}, [
  categoria(
    "Consultas",
    { "Consulta general": 60000, "Consulta a domicilio": 90000 },
    [especializada],
  ),
  categoria("Cirugías", {}, [
    categoria("Esterilización", { Gata: 280000, Perra: 350000 }),
    categoria("Limpieza dental", { "Con anestesia": 150000 }),
  ]),
  categoria("Vacunas", { Rabia: 45000, "Triple felina": 85000 }),
]);
function contarServicios(c) {
  return (
    c.servicios.length +
    c.subcategorias.reduce((n, h) => n + contarServicios(h), 0)
  );
}
function listarCatalogo(c, nivel = 0) {
  const tab = "  ".repeat(nivel);
  console.log(tab + c.nombre);
  for (const s of c.servicios)
    console.log(tab + "  " + s.nombre + " $" + s.precio);
  for (const h of c.subcategorias) listarCatalogo(h, nivel + 1);
}
function profundidad(c) {
  return 1 + c.subcategorias.reduce((n, h) => Math.max(n, profundidad(h)), 0);
}
const assert = require("node:assert/strict");
assert.equal(contarServicios(catalogo), 9);
assert.equal(profundidad(catalogo), 3);
especializada.subcategorias.push(
  categoria("Oftalmología", { "Examen ocular": 80000 }),
);
assert.equal(contarServicios(catalogo), 10);
assert.equal(profundidad(catalogo), 4);
if (require.main === module) listarCatalogo(catalogo);
module.exports = { catalogo, contarServicios, listarCatalogo, profundidad };
function rutaDeServicio(c, n) {
  if (c.servicios.some((s) => s.nombre === n)) return [c.nombre, n];
  for (const h of c.subcategorias) {
    const ruta = rutaDeServicio(h, n);
    if (ruta) return [c.nombre, ...ruta];
  }
  return null;
}
function buscarServicio(c, n) {
  const local = c.servicios.find((s) => s.nombre === n);
  if (local) return local;
  for (const h of c.subcategorias) {
    const s = buscarServicio(h, n);
    if (s) return s;
  }
  return null;
}
function suma(c) {
  return (
    c.servicios.reduce((t, s) => t + s.precio, 0) +
    c.subcategorias.reduce((t, h) => t + suma(h), 0)
  );
}
function precioPaquete(c) {
  return suma(c) * 0.9;
}
function serviciosEnRango(c, min, max) {
  return c.servicios
    .filter((s) => s.precio >= min && s.precio <= max)
    .concat(c.subcategorias.flatMap((h) => serviciosEnRango(h, min, max)));
}
Object.assign(module.exports, {
  rutaDeServicio,
  buscarServicio,
  precioPaquete,
  serviciosEnRango,
});
