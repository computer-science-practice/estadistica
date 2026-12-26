---
title: 'Tema 16. Correlación y regresión lineal simple'
description: Resumen del tema 16 de Estadística para repasar.
sidebar:
  label: '16. Correlación y regresión lineal simple'
  order: 16
---

$$
S_{xy} = \sum xy - n\bar{x}\bar{y} \qquad S_{xx} = \sum x^2 - n\bar{x}^2 \qquad S_{yy} = \sum y^2 - n\bar{y}^2
$$

| Qué | Fórmula | En R |
|---|---|---|
| Covarianza | $\dfrac{S_{xy}}{n - 1}$ | `cov(x, y)` |
| Correlación | $r = \dfrac{S_{xy}}{\sqrt{S_{xx} \cdot S_{yy}}}$ | `cor(x, y)` |
| Pendiente | $b = \dfrac{S_{xy}}{S_{xx}}$ | `lm(y ~ x)` |
| Ordenada en el origen | $a = \bar{y} - b\bar{x}$ | `lm(y ~ x)` |
| Residuo | $e = y - \hat{y}$ | `resid(modelo)` |
| $R^2$ | $1 - \dfrac{SC_R}{S_{yy}} = r^2$ | `summary(modelo)$r.squared` |
| Predicción | $\hat{y} = a + bx$ | `predict(modelo, data.frame(x = 4))` |

- $r$ está entre −1 y 1 y solo mide relaciones **lineales**: dibuja siempre los datos.
- La recta pasa por $(\bar{x}, \bar{y})$ y los residuos suman 0.
- Correlación no es causa: puede haber una tercera variable.
- No **extrapoles**: la recta vale entre las $x$ de los datos.
