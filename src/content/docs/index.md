---
title: Estadística
description: Material de refuerzo para aprender estadística (describir datos, probabilidad, intervalos de confianza, contrastes, ANOVA y regresión), a mano y con R, para el Grado en Ingeniería Informática.
tableOfContents: false
---

La estadística saca conclusiones de datos que varían: cuánto dura de verdad un viaje si cada uno dura distinto, si un cambio en una web
mejora las ventas o ha sido casualidad, cuántas bicicletas harán falta mañana. En informática está detrás del aprendizaje automático, de
las pruebas de rendimiento, de los experimentos A/B y de cualquier decisión tomada con datos.

La asignatura tiene cuatro partes: **describir** los datos que se tienen, medir la incertidumbre con la **probabilidad**, usar una muestra
para decir algo de toda la población (**inferencia**) y relacionar unas variables con otras (**regresión**).

Cada método se explica primero a mano, para entenderlo, y después con **R**, un lenguaje libre hecho para la estadística. No hace falta
saber programar: el tema 2 empieza desde cero. Un mismo ejemplo recorre la asignatura, el servicio de bicicletas públicas de una ciudad
inventada, con unos [datos que se pueden descargar](tablas/).

Para los temas 7 y 9 vienen bien las derivadas y las integrales de [Cálculo](https://computer-science-practice.github.io/calculo/), aunque
se recuerda lo que se usa.

Según la universidad, esta materia tiene otros nombres, como "Probabilidad y Estadística" o "Métodos Estadísticos". El contenido
también puede variar: compáralo con la guía docente de tu asignatura.

## Qué vas a encontrar

- **Temario**: la explicación completa de cada tema, con ejemplos resueltos a mano y con R, y gráficas.
- **Conceptos**: una ficha por definición, fórmula o método. Los términos enlazados del texto abren
  una ventanita con la definición, sin salir de la página.
- **Resumen**: cada tema en una página, para repasar.
- **[Tablas y datos](tablas/)**: las tablas normal, t, chi-cuadrado y F, y los datos del ejemplo.
- **[Ejercicios](ejercicios/)**: 100 por tema (60 en los dos primeros), de nivel fácil, medio y difícil, con pistas y corrección al
  momento. En unos calculas tú el resultado y en otros eliges el método, la instrucción de R o lo que dice su salida. Cada tema tiene
  además un examen.
- **[Práctica rápida](practica-rapida/)**: ejercicios al azar de uno en uno, para un rato suelto.
  Eliges los temas y el nivel, y lo dejas cuando quieras.
- **[Examen final](examen-final/)**: diez preguntas de nivel medio y difícil de los temas que
  elijas, sin saber de cuál es cada una.
- **[Recursos](recursos/)**: vídeos, libros abiertos y herramientas gratuitas.
- **[Referencias](referencias/)**: de dónde sale el material, con la bibliografía de la asignatura.


Cada tema se apoya en los anteriores, así que lo mejor es seguir el orden.

## Los temas

### Describir datos

1. [Población, muestra y tipos de muestreo](temario/tema-1/) · [resumen](resumen/tema-1/) · [ejercicios](ejercicios/tema-1/) · [examen](ejercicios/tema-1/examen/)
2. [Primeros pasos con R](temario/tema-2/) · [resumen](resumen/tema-2/) · [ejercicios](ejercicios/tema-2/) · [examen](ejercicios/tema-2/examen/)
3. [Tablas y gráficos](temario/tema-3/) · [resumen](resumen/tema-3/) · [ejercicios](ejercicios/tema-3/) · [examen](ejercicios/tema-3/examen/)
4. [Medidas de centro, dispersión y posición](temario/tema-4/) · [resumen](resumen/tema-4/) · [ejercicios](ejercicios/tema-4/) · [examen](ejercicios/tema-4/examen/)

### Probabilidad

5. [Sucesos, recuento y probabilidad](temario/tema-5/) · [resumen](resumen/tema-5/) · [ejercicios](ejercicios/tema-5/) · [examen](ejercicios/tema-5/examen/)
6. [Probabilidad condicionada y teorema de Bayes](temario/tema-6/) · [resumen](resumen/tema-6/) · [ejercicios](ejercicios/tema-6/) · [examen](ejercicios/tema-6/examen/)
7. [Variables aleatorias: esperanza y varianza](temario/tema-7/) · [resumen](resumen/tema-7/) · [ejercicios](ejercicios/tema-7/) · [examen](ejercicios/tema-7/examen/)
8. [Modelos discretos: binomial, geométrica y Poisson](temario/tema-8/) · [resumen](resumen/tema-8/) · [ejercicios](ejercicios/tema-8/) · [examen](ejercicios/tema-8/examen/)
9. [Modelos continuos: uniforme, exponencial y normal](temario/tema-9/) · [resumen](resumen/tema-9/) · [ejercicios](ejercicios/tema-9/) · [examen](ejercicios/tema-9/examen/)

### Inferencia

10. [Distribución de la media y teorema del límite central](temario/tema-10/) · [resumen](resumen/tema-10/) · [ejercicios](ejercicios/tema-10/) · [examen](ejercicios/tema-10/examen/)
11. [Intervalos de confianza](temario/tema-11/) · [resumen](resumen/tema-11/) · [ejercicios](ejercicios/tema-11/) · [examen](ejercicios/tema-11/examen/)
12. [Contraste de hipótesis](temario/tema-12/) · [resumen](resumen/tema-12/) · [ejercicios](ejercicios/tema-12/) · [examen](ejercicios/tema-12/examen/)
13. [Contrastes con dos muestras](temario/tema-13/) · [resumen](resumen/tema-13/) · [ejercicios](ejercicios/tema-13/) · [examen](ejercicios/tema-13/examen/)
14. [Tablas de contingencia y prueba chi-cuadrado](temario/tema-14/) · [resumen](resumen/tema-14/) · [ejercicios](ejercicios/tema-14/) · [examen](ejercicios/tema-14/examen/)
15. [Análisis de la varianza (ANOVA)](temario/tema-15/) · [resumen](resumen/tema-15/) · [ejercicios](ejercicios/tema-15/) · [examen](ejercicios/tema-15/examen/)

### Regresión

16. [Correlación y regresión lineal simple](temario/tema-16/) · [resumen](resumen/tema-16/) · [ejercicios](ejercicios/tema-16/) · [examen](ejercicios/tema-16/examen/)
17. [Inferencia y diagnóstico en la regresión](temario/tema-17/) · [resumen](resumen/tema-17/) · [ejercicios](ejercicios/tema-17/) · [examen](ejercicios/tema-17/examen/)
18. [Regresión lineal múltiple](temario/tema-18/) · [resumen](resumen/tema-18/) · [ejercicios](ejercicios/tema-18/) · [examen](ejercicios/tema-18/examen/)

