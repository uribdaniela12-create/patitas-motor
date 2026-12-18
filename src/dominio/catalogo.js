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
