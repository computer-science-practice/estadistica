---
title: 'Tema 17. Inferencia y diagnóstico en la regresión'
description: Resumen del tema 17 de Estadística para repasar.
sidebar:
  label: '17. Inferencia y diagnóstico en la regresión'
  order: 17
---

| Qué | Fórmula ($n - 2$ grados de libertad) | En R |
|---|---|---|
| Error estándar residual | $s_e = \sqrt{\dfrac{SC_R}{n - 2}}$ | `sigma(modelo)` |
| Error estándar de la pendiente | $s_b = \dfrac{s_e}{\sqrt{S_{xx}}}$ | `Std. Error` |
| Contraste de $\beta_1 = 0$ | $t = \dfrac{b}{s_b}$ | `summary(modelo)` |
| Intervalo para $\beta_1$ | $b \pm t_{\alpha/2} \cdot s_b$ | `confint(modelo)` |
| Media para $x_0$ | $\hat{y}_0 \pm t_{\alpha/2} \cdot s_e\sqrt{\dfrac{1}{n} + \dfrac{(x_0 - \bar{x})^2}{S_{xx}}}$ | `interval = "confidence"` |
| Un caso con $x_0$ | $\hat{y}_0 \pm t_{\alpha/2} \cdot s_e\sqrt{1 + \dfrac{1}{n} + \dfrac{(x_0 - \bar{x})^2}{S_{xx}}}$ | `interval = "prediction"` |

- **Modelo:** $y = \beta_0 + \beta_1x + \varepsilon$, con errores independientes, normales, de media 0 y con la misma varianza.
- **Residuos frente a ajustados:** curva, falta de linealidad; embudo, varianza no constante; sin forma, bien.
- **Gráfico Q-Q:** puntos sobre la recta, normalidad.
- Un p-valor pequeño dice que hay relación; $R^2$, si es fuerte.
