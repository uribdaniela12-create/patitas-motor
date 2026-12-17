# Bitácora de Patitas


## MiniReto 1 · Enlazar las atenciones de Lola

cabeza → vacunación → control → limpieza → null. Total $275.000. Cortar el enlace del control deja visibles dos atenciones y $125.000. Guardar la referencia antes de cortar permite recuperar la limpieza.


## MiniReto 2 · Insertar en ambos extremos

Vacía → [A] cambia cabeza y cola en ambos casos. [A] → [B,A] mueve cabeza y [A] → [A,B] mueve cola. [A,B] → [C,A,B] enlaza C con A y cambia cabeza. [A,B] → [A,B,C] enlaza B con C y cambia cola. Ambos extremos cuestan O(1).


## MiniReto 3 · Buscar, insertar y eliminar

Desde A → B → C, quitar A deja cabeza en B, quitar B enlaza A → C y quitar C deja cola en B → null. Buscar, insertar tras condición y eliminar cuestan O(n) en el peor caso. Para quitar la cola hay que encontrar su anterior porque los enlaces avanzan en un solo sentido.
