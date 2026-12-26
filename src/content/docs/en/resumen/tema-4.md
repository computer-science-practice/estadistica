---
title: 'Topic 4. Measures of centre, spread and position'
description: Summary of Statistics topic 4 for revision.
sidebar:
  label: '4. Measures of centre, spread and position'
  order: 4
---

| Measure | Formula | Do extremes affect it? |
|---|---|---|
| Mean | $\overline{x} = \dfrac{\sum x_i}{n}$ | Yes |
| Median | the central value when sorted | No |
| Mode | the most repeated one | No |
| Variance | $\sigma^2 = \dfrac{\sum (x_i - \overline{x})^2}{n} = \dfrac{\sum x_i^2}{n} - \overline{x}^2$ | Yes |
| Sample variance | $s^2 = \dfrac{\sum (x_i - \overline{x})^2}{n - 1}$ | Yes |
| Interquartile range | $RI = Q_3 - Q_1$ | No |
| Coefficient of variation | $CV = \dfrac{\sigma}{\lvert\overline{x}\rvert}$ | Yes |

- **Quartiles by hand:** the median of each half, without the central value if $n$ is odd.
- **Outlier:** outside $[Q_1 - 1{,}5\,RI,\ Q_3 + 1{,}5\,RI]$.
- **Change $y = a + bx$:** $\overline{y} = a + b\overline{x}$ and $\sigma_y = |b|\sigma_x$. Adding does not change the spread.
- **Standardised value:** $z = \dfrac{x - \overline{x}}{\sigma}$, in standard deviations.
- **Chebyshev:** within $k$ standard deviations there is at least $1 - \dfrac{1}{k^2}$ of the data.
- In R, `var` and `sd` divide by $n - 1$, and `quantile` interpolates.
