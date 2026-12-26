---
title: 'Tema 5. Sucesos, recuento y probabilidad'
description: Resumen del tema 5 de Estadística para repasar.
sidebar:
  label: '5. Sucesos, recuento y probabilidad'
  order: 5
---

| Suceso | Se escribe | Probabilidad |
|---|---|---|
| No ocurre $A$ | $\overline{A}$ | $1 - P(A)$ |
| Al menos uno | $A \cup B$ | $P(A) + P(B) - P(A \cap B)$ |
| Los dos | $A \cap B$ | |
| $A$ pero no $B$ | $A \setminus B$ | $P(A) - P(A \cap B)$ |
| Ninguno | $\overline{A \cup B} = \overline{A} \cap \overline{B}$ | $1 - P(A \cup B)$ |

- **Incompatibles:** no pueden ocurrir a la vez; entonces $P(A \cup B) = P(A) + P(B)$.
- **Laplace:** favorables entre posibles, solo si todos los casos son igual de probables.
- **"Al menos uno"** suele salir antes con el contrario, "ninguno".

| Elegir $k$ entre $n$ | Se repiten | No se repiten |
|---|---|---|
| Importa el orden | $n^k$ | $\dfrac{n!}{(n - k)!}$ |
| No importa el orden | | $\dbinom{n}{k} = \dfrac{n!}{k!(n - k)!}$ |

- Ordenar $n$ distintos: $n!$. Con iguales: $\dfrac{n!}{a!\,b!\cdots}$.
- $k$ de un tipo al coger $n$ sin devolver: $\dfrac{\binom{K}{k}\binom{N - K}{n - k}}{\binom{N}{n}}$.
- En R: `factorial(n)`, `choose(n, k)`, `sample(x, n)`.
