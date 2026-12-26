---
title: 'Topic 9. Continuous models: uniform, exponential and normal'
description: Summary of Statistics topic 9 for revision.
sidebar:
  label: '9. Continuous models: uniform, exponential and normal'
  order: 9
---

| Model | What for | $P(X \le x)$ | Mean | Variance |
|---|---|---|---|---|
| Uniform $U(a, b)$ | everything equally likely | $\dfrac{x - a}{b - a}$ | $\dfrac{a + b}{2}$ | $\dfrac{(b - a)^2}{12}$ |
| Exponential $Exp(\lambda)$ | time until the next occurrence | $1 - e^{-\lambda x}$ | $\dfrac{1}{\lambda}$ | $\dfrac{1}{\lambda^2}$ |
| Normal $N(\mu, \sigma)$ | sum of many causes | table or R | $\mu$ | $\sigma^2$ |

- **Standardising:** $z = \dfrac{x - \mu}{\sigma}$. The other way round: $x = \mu + z\sigma$.
- **Table:** $P(Z > z) = 1 - P(Z \le z)$ and $P(Z \le -z) = 1 - P(Z \le z)$.
- **68, 95 and 99,7 %** within 1, 2 and 3 standard deviations.
- **Sum or difference** of independent normals: means added or subtracted and $\sqrt{\sigma_1^2 + \sigma_2^2}$.
- **Binomial with the normal:** if $np \ge 5$ and $n(1 - p) \ge 5$, with half a point of correction.

| In R | What it gives |
|---|---|
| `punif(x, a, b)` · `pexp(x, lambda)` · `pnorm(x, mu, sigma)` | $P(X \le x)$ |
| `1 - pnorm(x, mu, sigma)` | $P(X > x)$ |
| `qnorm(p, mu, sigma)` | the value that leaves a probability $p$ below it |
