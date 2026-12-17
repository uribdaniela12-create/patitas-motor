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