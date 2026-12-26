---
title: 'Topic 12. Hypothesis testing'
description: Summary of Statistics topic 12 for revision.
sidebar:
  label: '12. Hypothesis testing'
  order: 12
---

1. $H_0$ (with the equals sign) and $H_1$ ($\ne$, $<$ or $>$), about the **population** and before seeing the data.
2. Significance level $\alpha$, almost always 0,05.
3. Statistic.
4. p-value.
5. p-value $\le \alpha$: $H_0$ is rejected. Otherwise, it is not. And the conclusion, in words.

| Test | Statistic | Distribution |
|---|---|---|
| Mean, known $\sigma$ | $z = \dfrac{\bar{x} - \mu_0}{\sigma/\sqrt{n}}$ | normal |
| Mean, unknown $\sigma$ | $t = \dfrac{\bar{x} - \mu_0}{s/\sqrt{n}}$ | t with $n - 1$ d. f. |
| Proportion | $z = \dfrac{\hat{p} - p_0}{\sqrt{p_0(1 - p_0)/n}}$ | normal |

| $H_1$ | p-value | In R, with the t |
|---|---|---|
| $\mu < \mu_0$ | $P(T \le t)$ | `pt(t, n - 1)` |
| $\mu > \mu_0$ | $P(T \ge t)$ | `1 - pt(t, n - 1)` |
| $\mu \ne \mu_0$ | $2 \cdot P(T \ge \lvert t\rvert)$ | `2 * pt(-abs(t), n - 1)` |

- **Type I:** rejecting $H_0$ when it is true ($\alpha$). **Type II:** not rejecting it when it is false ($\beta$). **Power:** $1 - \beta$.
- **With data in R:** `t.test(x, mu = 16, alternative = "less")`.
- The two-sided test rejects $\mu_0$ if it is **outside** the confidence interval of level $1 - \alpha$.
- The p-value is **not** the probability of $H_0$, and not rejecting is not proving.
