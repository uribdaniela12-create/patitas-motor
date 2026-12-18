const c = require("./src/dominio/catalogo"),
  s = require("./src/simulacion");
console.log("1. Catálogo");
c.listarCatalogo(c.catalogo);
console.log("2. Turnos");
const turnos = s.simular();
console.log("3. Corrección");
const registro = s.registrar(turnos);
console.log("4. Historias");
require("./src/reporte").mostrar(registro);
console.log(
  "5. Cirugías",
  c.buscarServicio(c.catalogo, "Gata"),
  c.rutaDeServicio(c.catalogo, "Gata"),
  c.precioPaquete(c.catalogo.subcategorias[1]),
);
