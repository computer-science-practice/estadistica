---
title: 'Topic 6. Conditional probability and Bayes'' theorem'
description: Summary of Statistics topic 6 for revision.
sidebar:
  label: '6. Conditional probability and Bayes'' theorem'
  order: 6
---

| Rule | Formula |
|---|---|
| Conditional | $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$ |
| Product | $P(A \cap B) = P(A) \cdot P(B \mid A)$ |
| Independent | $P(A \cap B) = P(A) \cdot P(B)$ |
| At least once in $n$ independent attempts | $1 - (1 - p)^n$ |
| Total probability | $P(B) = \sum P(A_i)\,P(B \mid A_i)$ |
| Bayes | $P(A_i \mid B) = \dfrac{P(A_i)\,P(B \mid A_i)}{P(B)}$ |

- The condition goes **after** the bar: "of the $B$, what part is $A$".
- $P(A \mid B) \ne P(B \mid A)$, except by coincidence.
- **Tree:** multiply along the path and add the paths.
- **Bayes in the tree:** the path of interest over all those that end in $B$.
- Independent is not the same as mutually exclusive.
- With a very rare problem, almost all the positives may be false, even if the test is good.
