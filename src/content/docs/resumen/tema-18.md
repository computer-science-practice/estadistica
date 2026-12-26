---
title: 'Tema 18. Regresión lineal múltiple'
description: Resumen del tema 18 de Estadística para repasar.
sidebar:
  label: '18. Regresión lineal múltiple'
  order: 18
---

$$
\hat{y} = b_0 + b_1x_1 + b_2x_2 + \dots + b_px_p
$$

| Qué | Cómo |
|---|---|
| Coeficiente $b_j$ | lo que cambia $y$ si $x_j$ sube 1 y las demás **no cambian** |
| Variable ficticia | 1 o 0; con $k$ categorías hacen falta $k - 1$ |
| Coeficiente de una ficticia | diferencia con la categoría de referencia (la primera por orden alfabético) |
| Contraste de una variable | $t = \dfrac{b_j}{s_{b_j}}$, con $n - p - 1$ g. l. |
| Contraste del modelo | $F = \dfrac{R^2/p}{(1 - R^2)/(n - p - 1)}$, con $p$ y $n - p - 1$ g. l. |
| $R^2$ ajustado | $1 - (1 - R^2)\dfrac{n - 1}{n - p - 1}$ |
| Multicolinealidad | $FIV_j = \dfrac{1}{1 - R_j^2}$; problemas por encima de 5 o de 10 |

- $R^2$ nunca baja al añadir variables; el **ajustado** sí: sirve para comparar modelos.
- Se quitan variables **de una en una**, empezando por la de p-valor más alto. A igualdad de explicación, el modelo más sencillo.
- En R: `lm(y ~ x1 + x2 + grupo, data = d)`.
