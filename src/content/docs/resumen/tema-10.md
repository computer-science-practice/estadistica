---
title: 'Tema 10. Distribución de la media y teorema del límite central'
description: Resumen del tema 10 de Estadística para repasar.
sidebar:
  label: '10. Distribución de la media y teorema del límite central'
  order: 10
---

| Estadístico | Distribución | Error estándar | Cuándo |
|---|---|---|---|
| Media, $\sigma$ conocida | $Z = \dfrac{\bar{X} - \mu}{\sigma/\sqrt{n}}$, normal | $\dfrac{\sigma}{\sqrt{n}}$ | población normal o $n \ge 30$ |
| Media, $\sigma$ desconocida | $T = \dfrac{\bar{X} - \mu}{s/\sqrt{n}}$, t con $n - 1$ g. l. | $\dfrac{s}{\sqrt{n}}$ | población normal o $n \ge 30$ |
| Proporción | $Z = \dfrac{\hat{p} - p}{\sqrt{p(1 - p)/n}}$, normal | $\sqrt{\dfrac{p(1 - p)}{n}}$ | $np \ge 5$ y $n(1 - p) \ge 5$ |

- **Teorema del límite central:** la media de muchos valores es casi normal aunque los valores no lo sean.
- **Un valor o la media:** para un valor se usa $\sigma$; para la media, $\dfrac{\sigma}{\sqrt{n}}$.
- **La mitad de error** cuesta una muestra **cuatro** veces mayor.
- **La t** tiene las colas más gruesas; con muchos grados de libertad es casi la normal.
- **En R:** `1 - pnorm(x, mu, sigma / sqrt(n))`, `pt(t, df = n - 1)` y `qt(p, df = n - 1)`.
