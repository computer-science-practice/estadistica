---
title: 'Tema 9. Modelos continuos: uniforme, exponencial y normal'
description: Resumen del tema 9 de Estadística para repasar.
sidebar:
  label: '9. Modelos continuos: uniforme, exponencial y normal'
  order: 9
---

| Modelo | Para qué | $P(X \le x)$ | Media | Varianza |
|---|---|---|---|---|
| Uniforme $U(a, b)$ | todo igual de fácil | $\dfrac{x - a}{b - a}$ | $\dfrac{a + b}{2}$ | $\dfrac{(b - a)^2}{12}$ |
| Exponencial $Exp(\lambda)$ | tiempo hasta la siguiente vez | $1 - e^{-\lambda x}$ | $\dfrac{1}{\lambda}$ | $\dfrac{1}{\lambda^2}$ |
| Normal $N(\mu, \sigma)$ | suma de muchas causas | tabla o R | $\mu$ | $\sigma^2$ |

- **Tipificar:** $z = \dfrac{x - \mu}{\sigma}$. Al revés: $x = \mu + z\sigma$.
- **Tabla:** $P(Z > z) = 1 - P(Z \le z)$ y $P(Z \le -z) = 1 - P(Z \le z)$.
- **68, 95 y 99,7 %** a menos de 1, 2 y 3 desviaciones típicas.
- **Suma o resta** de normales independientes: medias sumadas o restadas y $\sqrt{\sigma_1^2 + \sigma_2^2}$.
- **Binomial con la normal:** si $np \ge 5$ y $n(1 - p) \ge 5$, con medio punto de corrección.

| En R | Qué da |
|---|---|
| `punif(x, a, b)` · `pexp(x, lambda)` · `pnorm(x, mu, sigma)` | $P(X \le x)$ |
| `1 - pnorm(x, mu, sigma)` | $P(X > x)$ |
| `qnorm(p, mu, sigma)` | el valor que deja por debajo una probabilidad $p$ |
