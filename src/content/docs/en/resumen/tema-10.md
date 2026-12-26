---
title: 'Topic 10. Distribution of the mean and the central limit theorem'
description: Summary of Statistics topic 10 for revision.
sidebar:
  label: '10. Distribution of the mean and the central limit theorem'
  order: 10
---

| Statistic | Distribution | Standard error | When |
|---|---|---|---|
| Mean, known $\sigma$ | $Z = \dfrac{\bar{X} - \mu}{\sigma/\sqrt{n}}$, normal | $\dfrac{\sigma}{\sqrt{n}}$ | normal population or $n \ge 30$ |
| Mean, unknown $\sigma$ | $T = \dfrac{\bar{X} - \mu}{s/\sqrt{n}}$, t with $n - 1$ d. f. | $\dfrac{s}{\sqrt{n}}$ | normal population or $n \ge 30$ |
| Proportion | $Z = \dfrac{\hat{p} - p}{\sqrt{p(1 - p)/n}}$, normal | $\sqrt{\dfrac{p(1 - p)}{n}}$ | $np \ge 5$ and $n(1 - p) \ge 5$ |

- **Central limit theorem:** the mean of many values is almost normal even if the values are not.
- **One value or the mean:** for one value we use $\sigma$; for the mean, $\dfrac{\sigma}{\sqrt{n}}$.
- **Half the error** costs a sample **four** times larger.
- **The t** has thicker tails; with many degrees of freedom it is almost the normal.
- **In R:** `1 - pnorm(x, mu, sigma / sqrt(n))`, `pt(t, df = n - 1)` and `qt(p, df = n - 1)`.
