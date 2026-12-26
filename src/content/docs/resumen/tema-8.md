---
title: 'Tema 8. Modelos discretos: binomial, geométrica y Poisson'
description: Resumen del tema 8 de Estadística para repasar.
sidebar:
  label: '8. Modelos discretos: binomial, geométrica y Poisson'
  order: 8
---

| Modelo | Cuenta | $P(X = k)$ | Media | Varianza |
|---|---|---|---|---|
| Binomial $B(n, p)$ | éxitos en $n$ intentos | $\dbinom{n}{k}p^k(1 - p)^{n - k}$ | $np$ | $np(1 - p)$ |
| Geométrica | intentos hasta el primer éxito | $(1 - p)^{k - 1}p$ | $\dfrac{1}{p}$ | $\dfrac{1 - p}{p^2}$ |
| Poisson $Po(\lambda)$ | veces en un intervalo | $e^{-\lambda}\dfrac{\lambda^k}{k!}$ | $\lambda$ | $\lambda$ |

- **Binomial:** $n$ fijo, misma $p$, intentos independientes.
- **Geométrica:** $P(X > k) = (1 - p)^k$; no tiene memoria.
- **Poisson:** ajusta $\lambda$ al intervalo de la pregunta. Con $n$ grande y $p$ pequeña, $B(n, p) \approx Po(np)$.

| Probabilidad | En R (binomial) | Poisson |
|---|---|---|
| $P(X = k)$ | `dbinom(k, n, p)` | `dpois(k, lambda)` |
| $P(X \le k)$ | `pbinom(k, n, p)` | `ppois(k, lambda)` |
| $P(X \ge k)$ | `1 - pbinom(k - 1, n, p)` | `1 - ppois(k - 1, lambda)` |

- `dgeom` cuenta **fracasos**: $P(X = k)$ es `dgeom(k - 1, p)`.
