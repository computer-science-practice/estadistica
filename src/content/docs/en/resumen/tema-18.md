---
title: 'Topic 18. Multiple linear regression'
description: Summary of Statistics topic 18 for revision.
sidebar:
  label: '18. Multiple linear regression'
  order: 18
---

$$
\hat{y} = b_0 + b_1x_1 + b_2x_2 + \dots + b_px_p
$$

| What | How |
|---|---|
| Coefficient $b_j$ | how much $y$ changes if $x_j$ goes up by 1 and the others **do not change** |
| Dummy variable | 1 or 0; with $k$ categories $k - 1$ are needed |
| Coefficient of a dummy | difference from the reference category (the first in alphabetical order) |
| Test of a variable | $t = \dfrac{b_j}{s_{b_j}}$, with $n - p - 1$ d. f. |
| Test of the model | $F = \dfrac{R^2/p}{(1 - R^2)/(n - p - 1)}$, with $p$ and $n - p - 1$ d. f. |
| Adjusted $R^2$ | $1 - (1 - R^2)\dfrac{n - 1}{n - p - 1}$ |
| Multicollinearity | $VIF_j = \dfrac{1}{1 - R_j^2}$; problems above 5 or 10 |

- $R^2$ never goes down when variables are added; the **adjusted** one does: it is good for comparing models.
- Variables are removed **one at a time**, starting with the highest p-value. If they explain the same, the simpler model.
- In R: `lm(y ~ x1 + x2 + group, data = d)`.
