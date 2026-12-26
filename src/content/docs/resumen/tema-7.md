---
title: 'Tema 7. Variables aleatorias: esperanza y varianza'
description: Resumen del tema 7 de Estadística para repasar.
sidebar:
  label: '7. Variables aleatorias: esperanza y varianza'
  order: 7
---

| | Discreta | Continua |
|---|---|---|
| Se describe con | $p(x) = P(X = x)$, que suma 1 | $f(x)$, con área 1 |
| $P(a \le X \le b)$ | $\sum p(x)$ | $\displaystyle\int_a^b f(x)\,dx$ |
| Esperanza $\mu$ | $\sum x\,p(x)$ | $\displaystyle\int x f(x)\,dx$ |
| Varianza $\sigma^2$ | $\sum x^2 p(x) - \mu^2$ | $\displaystyle\int x^2 f(x)\,dx - \mu^2$ |

- **Función de distribución:** $F(x) = P(X \le x)$. $P(X > x) = 1 - F(x)$.
- En las discretas, $<$ y $\le$ no son lo mismo; en las continuas, sí.
- $E(a + bX) = a + bE(X)$ y $V(a + bX) = b^2V(X)$.
- $E(X + Y) = E(X) + E(Y)$ siempre.
- $V(X \pm Y) = V(X) + V(Y)$ si son **independientes**. Se suman las varianzas, nunca las desviaciones típicas.
- Juego justo: ganancia esperada 0.
