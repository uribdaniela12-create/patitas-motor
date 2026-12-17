const Cola = require("../src/estructuras/Cola"),
  assert = require("node:assert/strict");
const q = new Cola(),
  a = [];
assert.equal(q.desencolar(), null);
for (const mascota of ["Lola", "Toby", "Mía", "Max", "Kira"])
  q.encolar({ mascota, tutor: "Demo", horaLlegada: "8:00", motivo: "Control" });
for (const m of ["Lola", "Toby", "Mía", "Max", "Kira"])
  assert.equal(q.desencolar().mascota, m);
assert.equal(q.final, null);
assert.equal(q.frente, null);
console.time("Cola");
for (let i = 0; i < 100000; i++) q.encolar(i);
while (q.tamanio()) q.desencolar();
console.timeEnd("Cola");
console.time("Arreglo");
for (let i = 0; i < 100000; i++) a.push(i);
while (a.length) a.shift();
console.timeEnd("Arreglo");
