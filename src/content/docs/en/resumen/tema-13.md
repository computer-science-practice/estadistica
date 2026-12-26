---
title: 'Topic 13. Two-sample tests'
description: Summary of Statistics topic 13 for revision.
sidebar:
  label: '13. Two-sample tests'
  order: 13
---

| We compare | Statistic | Distribution |
|---|---|---|
| Paired data | $t = \dfrac{\bar{d}}{s_d/\sqrt{n}}$ | t with $n - 1$ d. f. ($n$ pairs) |
| Two means, equal variances | $t = \dfrac{\bar{x}_1 - \bar{x}_2}{s_p\sqrt{1/n_1 + 1/n_2}}$ | t with $n_1 + n_2 - 2$ d. f. |
| Two means, different variances | $t = \dfrac{\bar{x}_1 - \bar{x}_2}{\sqrt{s_1^2/n_1 + s_2^2/n_2}}$ | Welch's t (d. f. from R) |
| Two variances | $F = \dfrac{s_1^2}{s_2^2}$ | F with $n_1 - 1$ and $n_2 - 1$ d. f. |
| Two proportions | $z = \dfrac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1 - \hat{p})(1/n_1 + 1/n_2)}}$ | normal |

- **Common variance:** $s_p^2 = \dfrac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}$. **Pooled proportion:** $\hat{p} = \dfrac{x_1 + x_2}{n_1 + n_2}$.
- **Paired:** each value is linked to another (same person, same route). We subtract them and a single sample is left.
- **Interval:** difference $\pm$ critical value times standard error. If it contains 0, there is no evidence of a difference.

| In R | What it does |
|---|---|
| `t.test(x, y, paired = TRUE)` | paired |
| `t.test(x, y)` · `t.test(value ~ group, data = d)` | independent, Welch |
| `t.test(x, y, var.equal = TRUE)` | independent, common variance |
| `var.test(x, y)` | two variances |
| `prop.test(c(x1, x2), c(n1, n2), correct = FALSE)` | two proportions |
