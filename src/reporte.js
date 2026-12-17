const Registro = require("./dominio/RegistroClinico");
function cargar() {
  const r = new Registro();
  for (const [mascota, fecha, motivo, costo, medico] of [
    ["Lola", "02/02", "Vacunación anual", 85000],
    ["Lola", "15/03", "Control de peso", 40000, true],
    ["Lola", "20/05", "Limpieza dental", 150000],
    ["Toby", "10/01", "Consulta por cojera", 60000, true],
    ["Toby", "12/01", "Radiografía de pata", 120000, true],
    ["Toby", "05/04", "Vacunación anual", 85000],
    ["Mía", "18/02", "Esterilización", 280000],
    ["Mía", "25/02", "Control posquirúrgico", 0],
  ])
    r.registrarAtencion(mascota, {
      fecha,
      motivo,
      costo,
      veterinario: medico ? "Dr. Gómez" : "Dra. Ríos",
    });
  return r;
}
function mostrar(r) {
  for (const [m, l] of r.historiales) {
    let total = 0,
      ultima = null;
    l.recorrer((d) => {
      total += d.costo;
      if (d.motivo.startsWith("Vacunación")) ultima = d;
    });
    console.log(
      m,
      l.tamanio,
      total,
      "Última vacunación",
      l.buscar((d) => d === ultima)?.fecha ?? "sin registro",
    );
    console.table(l.aArreglo());
  }
}
if (require.main === module) mostrar(cargar());
module.exports = { cargar, mostrar };
