---
title: 'Tema 11. Intervalos de confianza'
description: Resumen del tema 11 de Estadística para repasar.
sidebar:
  label: '11. Intervalos de confianza'
  order: 11
---

| Se estima | Intervalo | Condición |
|---|---|---|
| $\mu$, con $\sigma$ conocida | $\bar{x} \pm z_{\alpha/2}\dfrac{\sigma}{\sqrt{n}}$ | normal o $n \ge 30$ |
| $\mu$, con $\sigma$ desconocida | $\bar{x} \pm t_{\alpha/2}\dfrac{s}{\sqrt{n}}$, con $n - 1$ g. l. | normal o $n \ge 30$ |
| $p$ | $\hat{p} \pm z_{\alpha/2}\sqrt{\dfrac{\hat{p}(1 - \hat{p})}{n}}$ | al menos 5 que lo cumplen y 5 que no |

- **Valores críticos de la normal:** 1,645 (90 %), 1,96 (95 %) y 2,576 (99 %).
- **Confianza del 95 %:** aciertan 95 de cada 100 intervalos hechos así. No es la probabilidad de que $\mu$ esté en uno concreto.
- **Más confianza,** intervalo más ancho. **Más datos,** más estrecho, con $\sqrt{n}$.
- **Tamaño de la muestra:** $n \ge \left(\dfrac{z_{\alpha/2}\,\sigma}{E}\right)^2$ o $n \ge \dfrac{z_{\alpha/2}^2\,p(1 - p)}{E^2}$, hacia arriba. Sin datos de $p$, 0,5.
- **En R:** `t.test(x, conf.level = 0.95)$conf.int`; `qnorm(0.975)` y `qt(0.975, n - 1)` para un 95 %.
