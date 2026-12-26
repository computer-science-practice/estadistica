---
title: 'Tema 4. Medidas de centro, dispersión y posición'
description: Resumen del tema 4 de Estadística para repasar.
sidebar:
  label: '4. Medidas de centro, dispersión y posición'
  order: 4
---

| Medida | Fórmula | ¿Le afectan los extremos? |
|---|---|---|
| Media | $\overline{x} = \dfrac{\sum x_i}{n}$ | Sí |
| Mediana | el valor central al ordenar | No |
| Moda | el más repetido | No |
| Varianza | $\sigma^2 = \dfrac{\sum (x_i - \overline{x})^2}{n} = \dfrac{\sum x_i^2}{n} - \overline{x}^2$ | Sí |
| Cuasivarianza | $s^2 = \dfrac{\sum (x_i - \overline{x})^2}{n - 1}$ | Sí |
| Rango intercuartílico | $RI = Q_3 - Q_1$ | No |
| Coeficiente de variación | $CV = \dfrac{\sigma}{\lvert\overline{x}\rvert}$ | Sí |

- **Cuartiles a mano:** la mediana de cada mitad, sin el dato central si $n$ es impar.
- **Atípico:** fuera de $[Q_1 - 1{,}5\,RI,\ Q_3 + 1{,}5\,RI]$.
- **Cambio $y = a + bx$:** $\overline{y} = a + b\overline{x}$ y $\sigma_y = |b|\sigma_x$. Sumar no cambia la dispersión.
- **Valor tipificado:** $z = \dfrac{x - \overline{x}}{\sigma}$, en desviaciones típicas.
- **Chebyshev:** a menos de $k$ desviaciones típicas hay al menos $1 - \dfrac{1}{k^2}$ de los datos.
- En R, `var` y `sd` dividen entre $n - 1$, y `quantile` interpola.
