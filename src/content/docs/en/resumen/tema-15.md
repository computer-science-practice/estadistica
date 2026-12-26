---
title: 'Topic 15. Analysis of variance (ANOVA)'
description: Summary of Statistics topic 15 for revision.
sidebar:
  label: '15. Analysis of variance (ANOVA)'
  order: 15
---

| | Sum of squares | Degrees of freedom | Mean square | $F$ |
|---|---|---|---|---|
| Between groups | $SC_E = \sum n_i(\bar{x}_i - \bar{x})^2$ | $k - 1$ | $MC_E = \dfrac{SC_E}{k - 1}$ | $\dfrac{MC_E}{MC_D}$ |
| Within | $SC_D = \sum (n_i - 1)s_i^2$ | $n - k$ | $MC_D = \dfrac{SC_D}{n - k}$ | |
| Total | $SC_T = SC_E + SC_D$ | $n - 1$ | | |

- $H_0$: all the means are equal. $H_1$: **some** one is different.
- The p-value is the right tail of the F with $k - 1$ and $n - k$ degrees of freedom.
- **Conditions:** independent groups, normal populations (or groups of 30 or more) and equal variances (the largest $s$, at most twice the smallest).
- If it is rejected, the pairs are compared **afterwards** with Tukey or with Bonferroni ($\dfrac{\alpha}{m}$).

| In R | What it does |
|---|---|
| `summary(aov(value ~ group, data = d))` | the ANOVA table |
| `TukeyHSD(aov(value ~ group, data = d))` | all the pairs, with corrected p-values |
| `oneway.test(value ~ group, data = d)` | ANOVA without assuming equal variances |
