const Recepcion = require("./dominio/Recepcion");
function simular() {
  const r = new Recepcion(),
    atendidos = [];
  const turnos = [
    [0, "Toby", "Control de vacunas"],
    [5, "Max", "Revisión de piel"],
    [10, "Luna", "Intoxicación", true],
    [20, "Simón", "Corte de uñas"],
    [25, "Kira", "Herida en pata", true],
    [40, "Nala", "Desparasitación"],
    [60, "Rocky", "Dificultad para respirar", true],
  ];
  const hora = (t) =>
    Math.floor(t / 60 + 8) + ":" + String(t % 60).padStart(2, "0");
  for (let t = 0; t < 140; t++) {
    for (const [minuto, mascota, motivo, urgente = false] of turnos)
      if (t === minuto)
        r.registrarLlegada({
          mascota,
          motivo,
          urgente,
          minuto,
          horaLlegada: hora(t),
          tutor: "Sin dato",
        });
    if (t % 20 === 0) {
      const turno = r.llamarSiguiente();
      atendidos.push({ ...turno, inicio: hora(t), espera: t - turno.minuto });
    }
  }
  console.table(atendidos);
  for (const tipo of [true, false]) {
    const grupo = atendidos.filter((t) => t.urgente === tipo);
    console.log(
      tipo ? "Urgencias" : "Generales",
      grupo.reduce((s, t) => s + t.espera, 0) / grupo.length,
      "min",
    );
  }
  return atendidos;
}
simular();
