/*
============================================================
JavaScript: Lógica y Control de Flujo
Programación — Lenguajes de Programación
Terciario Urquiza · Mayo 2026
============================================================
Escribí tu solución debajo de cada ejercicio.
Abrí la consola del navegador (F12) para ver los resultados.
============================================================ 
*/


/*
------------------------------------------------------------
Ejercicio 01 — if / else básico
------------------------------------------------------------
Declarar una variable "temperatura" con un valor numérico.
Usando un if/else, imprimir "Hace calor" si es mayor a 30,
o "Está fresco" si no lo es.
*/

// Tu código acá:


/* 
------------------------------------------------------------
Ejercicio 02 — else if · Sistema de calificaciones
------------------------------------------------------------
Declarar una variable "nota" con un valor entre 0 y 100.
Usando if / else if / else, imprimir la calificación:
   90 o más  → "Sobresaliente"
   70 o más  → "Aprobado"
   50 o más  → "Regular"
   menos de 50 → "Desaprobado"
*/

// Tu código acá:


/* 
------------------------------------------------------------
Ejercicio 03 — Truthy y Falsy
------------------------------------------------------------
Sin ejecutar el código, predecir qué rama del if se ejecuta
en cada caso y justificar por qué. Después ejecutarlo para
confirmar tu predicción.
*/

const nombre = ""
if (nombre) {
  console.log("Tiene nombre")
} else {
  console.log("Sin nombre")
}

const edad = 0
if (edad) {
  console.log("Tiene edad")
} else {
  console.log("Sin edad")
}

const usuario = {}
if (usuario) {
  console.log("Existe usuario")
} else {
  console.log("No existe usuario")
}

/* 
------------------------------------------------------------
Ejercicio 04 — Condiciones compuestas
------------------------------------------------------------
Declarar variables "usuario" y "contrasena".
Usando operadores lógicos dentro de un if/else, imprimir
"Acceso concedido" solo si el usuario es "admin" Y la
contraseña es "1234". En cualquier otro caso: "Acceso denegado".
*/

// Tu código acá:


/* 
------------------------------------------------------------
Ejercicio 05 — while básico
------------------------------------------------------------
Usando un while, imprimir los números del 1 al 10 en consola.
Prestar atención a actualizar el contador en cada iteración.
*/

// Tu código acá:

/* 
------------------------------------------------------------
Ejercicio 06 — while con condición real · Saldo bancario
------------------------------------------------------------
Declarar una variable "saldo" con valor 1000.
Usando un while, simular retiros de 150 por iteración e
imprimir el saldo restante en cada paso.
El loop debe detenerse cuando el saldo sea menor a 150.
*/

// Tu código acá:


/* 
------------------------------------------------------------
Ejercicio 07 — for básico · Tabla de multiplicar
------------------------------------------------------------
Usando un for, imprimir la tabla de multiplicar del 5
del 1 al 10 con el formato:
  "5 x 1 = 5"
  "5 x 2 = 10"
  ...
  "5 x 10 = 50"
*/

// Tu código acá:



/* 
------------------------------------------------------------
Ejercicio 08 — for con if adentro · Números pares
------------------------------------------------------------
Usando un for que vaya del 1 al 20, imprimir solo los
números pares. Usar el operador módulo % para determinar
si un número es par.
*/

// Tu código acá:


/* 
------------------------------------------------------------
Ejercicio 09 — for...of · Total de precios
------------------------------------------------------------
Usar for...of para calcular e imprimir el total de todos
los precios del siguiente array.
*/

const precios = [1200, 850, 3400, 220, 780]

// Tu código acá:


/*
------------------------------------------------------------
Ejercicio 10 — Integrador · Estado de la clase
------------------------------------------------------------
Usar for...of para recorrer el array de estudiantes e
imprimir un mensaje por alumno/a según su nota,
usando los mismos rangos del Ejercicio 02.
Formato: "Ana: Aprobado", "Carlos: Desaprobado", etc.
*/

const estudiantes = [
  { nombre: "Ana",     nota: 85 },
  { nombre: "Carlos",  nota: 45 },
  { nombre: "Melanie", nota: 62 },
  { nombre: "Lucas",   nota: 91 },
]

// Tu código acá: