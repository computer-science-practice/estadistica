---
title: 'Topic 5. Events, counting and probability'
description: Summary of Statistics topic 5 for revision.
sidebar:
  label: '5. Events, counting and probability'
  order: 5
---

| Event | Written | Probability |
|---|---|---|
| $A$ does not happen | $\overline{A}$ | $1 - P(A)$ |
| At least one | $A \cup B$ | $P(A) + P(B) - P(A \cap B)$ |
| Both | $A \cap B$ | |
| $A$ but not $B$ | $A \setminus B$ | $P(A) - P(A \cap B)$ |
| Neither | $\overline{A \cup B} = \overline{A} \cap \overline{B}$ | $1 - P(A \cup B)$ |

- **Mutually exclusive:** they cannot happen at once; then $P(A \cup B) = P(A) + P(B)$.
- **Laplace:** favourable over possible, only if all the cases are equally likely.
- **"At least one"** is usually quicker with the complement, "none".

| Choosing $k$ out of $n$ | Repeated | Not repeated |
|---|---|---|
| The order matters | $n^k$ | $\dfrac{n!}{(n - k)!}$ |
| The order does not matter | | $\dbinom{n}{k} = \dfrac{n!}{k!(n - k)!}$ |

- Ordering $n$ different ones: $n!$. With equal ones: $\dfrac{n!}{a!\,b!\cdots}$.
- $k$ of one type when taking $n$ without replacement: $\dfrac{\binom{K}{k}\binom{N - K}{n - k}}{\binom{N}{n}}$.
- In R: `factorial(n)`, `choose(n, k)`, `sample(x, n)`.
