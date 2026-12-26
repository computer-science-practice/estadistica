# Estadística

Asignatura de Estadística de **Computer Science Practice**, un proyecto con material de refuerzo
para el Grado en Ingeniería Informática. Va de describir unos datos a sacar conclusiones con ellos:
probabilidad, inferencia y regresión, a mano y con R. El contenido sigue los planes de estudio de
las universidades españolas.

Web: https://computer-science-practice.github.io/estadistica/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con ejemplos resueltos, gráficos y código de R con su salida. |
| Conceptos | Una ficha por concepto: medidas, distribuciones, contrastes… |
| Resumen | Versión condensada de cada tema, para repasar. |
| Tablas y datos | Las tablas normal, t de Student, chi-cuadrado y F, calculadas con R, y los datos del temario para descargar. |
| Ejercicios | Unos 100 por tema (60 en los dos primeros), de tres niveles, con pistas y corrección al momento, y un examen por tema. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Recursos | Vídeos, libros abiertos y herramientas externas. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Dieciocho temas en cuatro bloques:

**Describir datos**

1. [Población, muestra y tipos de muestreo](https://computer-science-practice.github.io/estadistica/temario/tema-1/)
2. [Primeros pasos con R](https://computer-science-practice.github.io/estadistica/temario/tema-2/)
3. [Tablas y gráficos](https://computer-science-practice.github.io/estadistica/temario/tema-3/)
4. [Medidas de centro, dispersión y posición](https://computer-science-practice.github.io/estadistica/temario/tema-4/)

**Probabilidad**

5. [Sucesos, recuento y probabilidad](https://computer-science-practice.github.io/estadistica/temario/tema-5/)
6. [Probabilidad condicionada y teorema de Bayes](https://computer-science-practice.github.io/estadistica/temario/tema-6/)
7. [Variables aleatorias: esperanza y varianza](https://computer-science-practice.github.io/estadistica/temario/tema-7/)
8. [Modelos discretos: binomial, geométrica y Poisson](https://computer-science-practice.github.io/estadistica/temario/tema-8/)
9. [Modelos continuos: uniforme, exponencial y normal](https://computer-science-practice.github.io/estadistica/temario/tema-9/)

**Inferencia**

10. [Distribución de la media y teorema del límite central](https://computer-science-practice.github.io/estadistica/temario/tema-10/)
11. [Intervalos de confianza](https://computer-science-practice.github.io/estadistica/temario/tema-11/)
12. [Contraste de hipótesis](https://computer-science-practice.github.io/estadistica/temario/tema-12/)
13. [Contrastes con dos muestras](https://computer-science-practice.github.io/estadistica/temario/tema-13/)
14. [Tablas de contingencia y prueba chi-cuadrado](https://computer-science-practice.github.io/estadistica/temario/tema-14/)
15. [Análisis de la varianza (ANOVA)](https://computer-science-practice.github.io/estadistica/temario/tema-15/)

**Regresión**

16. [Correlación y regresión lineal simple](https://computer-science-practice.github.io/estadistica/temario/tema-16/)
17. [Inferencia y diagnóstico en la regresión](https://computer-science-practice.github.io/estadistica/temario/tema-17/)
18. [Regresión lineal múltiple](https://computer-science-practice.github.io/estadistica/temario/tema-18/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← ejercicios (uno por archivo YAML, en los dos idiomas)
astro.config.mjs         ← configuración de la asignatura
```

Las fórmulas se escriben en LaTeX entre dólares (`$x^2$`, o `$$ … $$` en un bloque aparte), y los
gráficos se dibujan al compilar a partir de sus datos. Los datos de Ribabici, en `public/datos/`,
son inventados. La configuración común, el encabezado, el pie y el despliegue vienen del repositorio
compartido [toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
