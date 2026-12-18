# Bitácora de Patitas


## MiniReto 1 · Enlazar las atenciones de Lola

cabeza → vacunación → control → limpieza → null. Total $275.000. Cortar el enlace del control deja visibles dos atenciones y $125.000. Guardar la referencia antes de cortar permite recuperar la limpieza.


## MiniReto 2 · Insertar en ambos extremos

Vacía → [A] cambia cabeza y cola en ambos casos. [A] → [B,A] mueve cabeza y [A] → [A,B] mueve cola. [A,B] → [C,A,B] enlaza C con A y cambia cabeza. [A,B] → [A,B,C] enlaza B con C y cambia cola. Ambos extremos cuestan O(1).


## MiniReto 3 · Buscar, insertar y eliminar

Desde A → B → C, quitar A deja cabeza en B, quitar B enlaza A → C y quitar C deja cola en B → null. Buscar, insertar tras condición y eliminar cuestan O(n) en el peor caso. Para quitar la cola hay que encontrar su anterior porque los enlaces avanzan en un solo sentido.


## MiniReto 4 · v0.1 · Registro clínico

Un Map separa historiales por mascota. Lola suma $275.000, Toby $265.000 y Mía $280.000. Un control gratuito también cuenta.

Operación | Lista | Arreglo
---|---|---
Agregar al final | O(1) | O(1) amortizado
Agregar al inicio | O(1) | O(n)
Acceder a k | O(k) | O(1)
Buscar | O(n) | O(n)
Eliminar primera | O(1) | O(n)


## MiniReto 5 · Comparar colas FIFO

Frente → Lola → Toby → Mía ← final. Al retirar a Lola, frente → Toby → Mía ← final. Encolar y desencolar con enlaces cuestan O(1). push es O(1) amortizado y shift O(n) por desplazamiento. Tiempos de 100.000 entradas y salidas.

    Cola: 18.663ms
    Arreglo: 641.792ms

## MiniReto 6 · Simular turnos con prioridades

Orden manual y observado con un consultorio y turnos de 20 minutos. Toby 8:00, Luna 8:20, Kira 8:40, Rocky 9:00, Max 9:20, Simón 9:40 y Nala 10:00. Rocky llega justo al quedar libre el consultorio. Urgencias esperan (10+15+0)/3 = 8,33 min y generales (0+75+80+80)/4 = 58,75 min.


## MiniReto 7 · Deshacer y rehacer cambios

Dos pilas de nodos permiten insertar y quitar por la cabeza en O(1). El editor guarda copias de la secuencia de referencias para restaurar la posición exacta en O(n).

Acción | Deshacer | Rehacer | Historial
---|---|---|---
+A | +A | — | A
+B | +A +B | — | AB
−A | +A +B −A | — | B
Deshacer | +A +B | −A | AB
Deshacer | +A | −A +B | A
Rehacer | +A +B | −A | AB
+C | +A +B +C | — | ABC
Rehacer | +A +B +C | — | ABC


## MiniReto 8 · v0.2 · Integrar recepción e historiales

El control de Toby se registra por error en Lola. Deshacer recupera el historial anterior y la corrección asigna el turno a Toby. Un turno sin tarifa usa cero provisional y queda marcado como pendiente.

Estructura | Regla | Uso | Costo
---|---|---|---
Lista | Secuencial | Historial | agregar O(1), buscar O(n)
Cola | FIFO | Turnos por prioridad | entrada y salida O(1)
Pila | LIFO | Correcciones | apilar y quitar O(1)
Map | Clave | Mascota | consulta esperada O(1)


## MiniReto 9 · Recorrer el catálogo recursivamente

Una hoja aporta su número de servicios, imprime su nombre y precios, y tiene profundidad 1. Cada llamada baja a una hija. Al regresar se suman cantidades, se continúa la impresión con sangría o se suma 1 al máximo de las hijas. Pila de llamadas, Cirugías → Esterilización → devuelve 2 → Cirugías → Limpieza dental → devuelve 1 → Cirugías devuelve 3. El examen ocular de ejemplo ($80.000) cambia el conteo de 9 a 10 y la profundidad de 3 a 4.


## MiniReto 10 · Buscar servicios, rutas y paquetes

La búsqueda se detiene al encontrar el nombre. Una hoja sin coincidencia devuelve null. La ruta se arma al regresar. Cirugías cuesta $780.000 antes de descuento y $702.000 después. Descontar también en las hijas daría $631.800. La suma interna mantiene tarifas completas.


## MiniReto 11 · Contrastar lista iterativa y recursiva

Cada llamada guarda un nodo hasta que siguiente es null. Imprimir al regresar invierte el orden. Con 100.000 nodos se observa RangeError al superar la pila de Node. El motor usa ciclos para historiales grandes y reserva la recursión para trazas pequeñas.

Operación | Iterativa tiempo / espacio | Recursiva tiempo / espacio
---|---|---
Tamaño almacenado | O(1) / O(1) | O(n) / O(n)
Costo | O(n) / O(1) | O(n) / O(n)
Buscar | O(n) / O(1) | O(n) / O(n)
Imprimir al revés | O(n) / O(n) con copia | O(n) / O(n)


## MiniReto 12 · v1.0 · Demostración y pruebas integradas

Los retos 1 a 4 enlazan nodos, mantienen extremos, corrigen enlaces y separan historiales por clave. Del 5 al 8 se usan colas para conservar orden, dos prioridades, pilas para deshacer y un editor para corregir asignaciones. Del 9 al 12 se recorre el árbol, se buscan rutas, se compara la recursión con ciclos y se integra la demostración.
