---
title: 'Tema 6. Probabilidad condicionada y teorema de Bayes'
description: Resumen del tema 6 de Estadística para repasar.
sidebar:
  label: '6. Probabilidad condicionada y teorema de Bayes'
  order: 6
---

| Regla | Fórmula |
|---|---|
| Condicionada | $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$ |
| Producto | $P(A \cap B) = P(A) \cdot P(B \mid A)$ |
| Independientes | $P(A \cap B) = P(A) \cdot P(B)$ |
| Al menos una vez en $n$ intentos independientes | $1 - (1 - p)^n$ |
| Probabilidad total | $P(B) = \sum P(A_i)\,P(B \mid A_i)$ |
| Bayes | $P(A_i \mid B) = \dfrac{P(A_i)\,P(B \mid A_i)}{P(B)}$ |

- La condición va **detrás** de la barra: "de los $B$, qué parte es $A$".
- $P(A \mid B) \ne P(B \mid A)$, salvo casualidad.
- **Árbol:** se multiplica a lo largo del camino y se suman los caminos.
- **Bayes en el árbol:** el camino que interesa entre todos los que acaban en $B$.
- Independientes no es lo mismo que incompatibles.
- Con un problema muy raro, casi todos los positivos pueden ser falsos, aunque la prueba sea buena.
