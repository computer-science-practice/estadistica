---
title: 'Topic 7. Random variables: expectation and variance'
description: Summary of Statistics topic 7 for revision.
sidebar:
  label: '7. Random variables: expectation and variance'
  order: 7
---

| | Discrete | Continuous |
|---|---|---|
| Described by | $p(x) = P(X = x)$, which adds up to 1 | $f(x)$, with area 1 |
| $P(a \le X \le b)$ | $\sum p(x)$ | $\displaystyle\int_a^b f(x)\,dx$ |
| Expectation $\mu$ | $\sum x\,p(x)$ | $\displaystyle\int x f(x)\,dx$ |
| Variance $\sigma^2$ | $\sum x^2 p(x) - \mu^2$ | $\displaystyle\int x^2 f(x)\,dx - \mu^2$ |

- **Distribution function:** $F(x) = P(X \le x)$. $P(X > x) = 1 - F(x)$.
- For discrete variables, $<$ and $\le$ are not the same; for continuous ones, they are.
- $E(a + bX) = a + bE(X)$ and $V(a + bX) = b^2V(X)$.
- $E(X + Y) = E(X) + E(Y)$ always.
- $V(X \pm Y) = V(X) + V(Y)$ if they are **independent**. Variances are added, never standard deviations.
- Fair game: expected gain 0.
