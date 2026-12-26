---
title: 'Topic 14. Contingency tables and the chi-squared test'
description: Summary of Statistics topic 14 for revision.
sidebar:
  label: '14. Contingency tables and the chi-squared test'
  order: 14
---

$$
\chi^2 = \sum \dfrac{(O - E)^2}{E}
$$

| | Independence | Goodness of fit |
|---|---|---|
| Question | are two categorical variables related? | does a variable follow a given distribution? |
| $H_0$ | they are independent | the probabilities are the $p_i$ |
| Expected | $E = \dfrac{\text{row} \cdot \text{column}}{\text{total}}$ | $E_i = n \cdot p_i$ |
| Degrees of freedom | $(f - 1)(c - 1)$ | $k - 1$, and one less per estimated parameter |
| In R | `chisq.test(tab)` | `chisq.test(x, p = ...)` |

- The p-value is the **right tail** of the chi-squared: `1 - pchisq(statistic, df)`.
- All the **expected** ones, at least 5. If not, categories are merged.
- **Residual** of a cell: $\dfrac{O - E}{\sqrt{E}}$. Those over 2 in absolute value point to where the relation is.
- In $2 \times 2$ tables, `correct = FALSE` removes R's correction, and $\chi^2 = z^2$ of the test for two proportions.
- Always with counts, not percentages. A relation is not a cause.
