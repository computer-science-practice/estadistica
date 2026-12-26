---
title: 'Topic 8. Discrete models: binomial, geometric and Poisson'
description: Summary of Statistics topic 8 for revision.
sidebar:
  label: '8. Discrete models: binomial, geometric and Poisson'
  order: 8
---

| Model | It counts | $P(X = k)$ | Mean | Variance |
|---|---|---|---|---|
| Binomial $B(n, p)$ | successes in $n$ trials | $\dbinom{n}{k}p^k(1 - p)^{n - k}$ | $np$ | $np(1 - p)$ |
| Geometric | trials up to the first success | $(1 - p)^{k - 1}p$ | $\dfrac{1}{p}$ | $\dfrac{1 - p}{p^2}$ |
| Poisson $Po(\lambda)$ | times in an interval | $e^{-\lambda}\dfrac{\lambda^k}{k!}$ | $\lambda$ | $\lambda$ |

- **Binomial:** fixed $n$, same $p$, independent trials.
- **Geometric:** $P(X > k) = (1 - p)^k$; it has no memory.
- **Poisson:** adapt $\lambda$ to the interval in the question. With large $n$ and small $p$, $B(n, p) \approx Po(np)$.

| Probability | In R (binomial) | Poisson |
|---|---|---|
| $P(X = k)$ | `dbinom(k, n, p)` | `dpois(k, lambda)` |
| $P(X \le k)$ | `pbinom(k, n, p)` | `ppois(k, lambda)` |
| $P(X \ge k)$ | `1 - pbinom(k - 1, n, p)` | `1 - ppois(k - 1, lambda)` |

- `dgeom` counts **failures**: $P(X = k)$ is `dgeom(k - 1, p)`.
