# Patitas · Motor de clínica veterinaria

Con Node.js 22, sin dependencias, ejecuta desde la raíz `node src/reporte.js` para consultar los historiales de Lola, Toby y Mía. Cada mascota tiene una lista enlazada dentro de un Map. Prueba los extremos con `node pruebas/lista.js`.

En v0.2, `node src/simulacion.js` muestra la cola de urgencias, los turnos generales y la corrección de una atención. El costo provisional cero excluye los cobros pendientes del total conocido.

## v1.0

Ejecuta `node demo.js` y después `node pruebas/todo.js`. Cada grupo indica OK o FALLA. La prueba de profundidad captura el límite de pila de Node. Los datos de la mañana son simulados.

En src/estructuras están los nodos y contenedores. En src/dominio están la recepción, el registro, el editor y el catálogo. Consulta [la bitácora](bitacora.md) para ver las trazas.

Estructura | Aplicación y operación | Tiempo
---|---|---
Lista | agregar en extremos, buscar y eliminar por condición | O(1), O(n), O(n)
Cola | registrar y llamar turnos | O(1)
Pila | apilar y desapilar cambios | O(1)
Editor | copiar historial para restaurarlo | O(n)
Map | encontrar mascota | O(1) esperado
Árbol | contar o buscar servicios | O(categorías + servicios)
