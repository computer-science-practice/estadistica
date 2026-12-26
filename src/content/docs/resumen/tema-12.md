---
title: 'Tema 12. Contraste de hipótesis'
description: Resumen del tema 12 de Estadística para repasar.
sidebar:
  label: '12. Contraste de hipótesis'
  order: 12
---

1. $H_0$ (con el igual) y $H_1$ ($\ne$, $<$ o $>$), sobre la **población** y antes de ver los datos.
2. Nivel de significación $\alpha$, casi siempre 0,05.
3. Estadístico.
4. p-valor.
5. p-valor $\le \alpha$: se rechaza $H_0$. Si no, no se rechaza. Y la conclusión, con palabras.

| Contraste | Estadístico | Distribución |
|---|---|---|
| Media, $\sigma$ conocida | $z = \dfrac{\bar{x} - \mu_0}{\sigma/\sqrt{n}}$ | normal |
| Media, $\sigma$ desconocida | $t = \dfrac{\bar{x} - \mu_0}{s/\sqrt{n}}$ | t con $n - 1$ g. l. |
| Proporción | $z = \dfrac{\hat{p} - p_0}{\sqrt{p_0(1 - p_0)/n}}$ | normal |

| $H_1$ | p-valor | En R, con la t |
|---|---|---|
| $\mu < \mu_0$ | $P(T \le t)$ | `pt(t, n - 1)` |
| $\mu > \mu_0$ | $P(T \ge t)$ | `1 - pt(t, n - 1)` |
| $\mu \ne \mu_0$ | $2 \cdot P(T \ge \lvert t\rvert)$ | `2 * pt(-abs(t), n - 1)` |

- **Tipo I:** rechazar $H_0$ siendo cierta ($\alpha$). **Tipo II:** no rechazarla siendo falsa ($\beta$). **Potencia:** $1 - \beta$.
- **Con datos en R:** `t.test(x, mu = 16, alternative = "less")`.
- El bilateral rechaza $\mu_0$ si queda **fuera** del intervalo de confianza de nivel $1 - \alpha$.
- El p-valor **no** es la probabilidad de $H_0$, y no rechazar no es demostrar.
