---
title: 'Tema 13. Contrastes con dos muestras'
description: Resumen del tema 13 de Estadística para repasar.
sidebar:
  label: '13. Contrastes con dos muestras'
  order: 13
---

| Se compara | Estadístico | Distribución |
|---|---|---|
| Datos apareados | $t = \dfrac{\bar{d}}{s_d/\sqrt{n}}$ | t con $n - 1$ g. l. ($n$ parejas) |
| Dos medias, varianzas iguales | $t = \dfrac{\bar{x}_1 - \bar{x}_2}{s_p\sqrt{1/n_1 + 1/n_2}}$ | t con $n_1 + n_2 - 2$ g. l. |
| Dos medias, varianzas distintas | $t = \dfrac{\bar{x}_1 - \bar{x}_2}{\sqrt{s_1^2/n_1 + s_2^2/n_2}}$ | t de Welch (g. l. de R) |
| Dos varianzas | $F = \dfrac{s_1^2}{s_2^2}$ | F con $n_1 - 1$ y $n_2 - 1$ g. l. |
| Dos proporciones | $z = \dfrac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1 - \hat{p})(1/n_1 + 1/n_2)}}$ | normal |

- **Varianza común:** $s_p^2 = \dfrac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}$. **Proporción común:** $\hat{p} = \dfrac{x_1 + x_2}{n_1 + n_2}$.
- **Apareados:** cada dato va unido a otro (misma persona, misma ruta). Se restan y queda una muestra.
- **Intervalo:** diferencia $\pm$ valor crítico por error estándar. Si contiene el 0, no hay pruebas de diferencia.

| En R | Qué hace |
|---|---|
| `t.test(x, y, paired = TRUE)` | apareados |
| `t.test(x, y)` · `t.test(dato ~ grupo, data = d)` | independientes, Welch |
| `t.test(x, y, var.equal = TRUE)` | independientes, varianza común |
| `var.test(x, y)` | dos varianzas |
| `prop.test(c(x1, x2), c(n1, n2), correct = FALSE)` | dos proporciones |
