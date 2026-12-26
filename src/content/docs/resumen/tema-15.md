---
title: 'Tema 15. Análisis de la varianza (ANOVA)'
description: Resumen del tema 15 de Estadística para repasar.
sidebar:
  label: '15. Análisis de la varianza (ANOVA)'
  order: 15
---

| | Suma de cuadrados | Grados de libertad | Media cuadrática | $F$ |
|---|---|---|---|---|
| Entre grupos | $SC_E = \sum n_i(\bar{x}_i - \bar{x})^2$ | $k - 1$ | $MC_E = \dfrac{SC_E}{k - 1}$ | $\dfrac{MC_E}{MC_D}$ |
| Dentro | $SC_D = \sum (n_i - 1)s_i^2$ | $n - k$ | $MC_D = \dfrac{SC_D}{n - k}$ | |
| Total | $SC_T = SC_E + SC_D$ | $n - 1$ | | |

- $H_0$: todas las medias son iguales. $H_1$: **alguna** es distinta.
- El p-valor es la cola derecha de la F con $k - 1$ y $n - k$ grados de libertad.
- **Condiciones:** grupos independientes, poblaciones normales (o grupos de 30 o más) y varianzas iguales (la mayor $s$, como mucho el doble de la menor).
- Si se rechaza, **después** se comparan las parejas con Tukey o con Bonferroni ($\dfrac{\alpha}{m}$).

| En R | Qué hace |
|---|---|
| `summary(aov(dato ~ grupo, data = d))` | la tabla ANOVA |
| `TukeyHSD(aov(dato ~ grupo, data = d))` | todas las parejas, con p-valores corregidos |
| `oneway.test(dato ~ grupo, data = d)` | ANOVA sin suponer varianzas iguales |
