const Nodo = require("../src/estructuras/Nodo");
const cabeza = new Nodo({
  fecha: "02/02",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000,
});
cabeza.siguiente = new Nodo({
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000,
});
const limpieza = new Nodo({
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
});
cabeza.siguiente.siguiente = limpieza;
let actual = cabeza;
while (actual) {
  console.log(actual.dato);
  actual = actual.siguiente;
}
function total() {
  let suma = 0;
  for (let n = cabeza; n; n = n.siguiente) suma += n.dato.costo;
  return suma;
}
console.log(total());
cabeza.siguiente.siguiente = null;
console.log(total());
cabeza.siguiente.siguiente = limpieza;
