---
title: 'Tema 14. Tablas de contingencia y prueba chi-cuadrado'
description: Resumen del tema 14 de Estadística para repasar.
sidebar:
  label: '14. Tablas de contingencia y prueba chi-cuadrado'
  order: 14
---

$$
\chi^2 = \sum \dfrac{(O - E)^2}{E}
$$

| | Independencia | Bondad de ajuste |
|---|---|---|
| Pregunta | ¿tienen relación dos variables cualitativas? | ¿sigue una variable un reparto dado? |
| $H_0$ | son independientes | las probabilidades son las $p_i$ |
| Esperadas | $E = \dfrac{\text{fila} \cdot \text{columna}}{\text{total}}$ | $E_i = n \cdot p_i$ |
| Grados de libertad | $(f - 1)(c - 1)$ | $k - 1$, y uno menos por parámetro estimado |
| En R | `chisq.test(tabla)` | `chisq.test(x, p = ...)` |

- El p-valor es la **cola derecha** de la chi-cuadrado: `1 - pchisq(estadistico, gl)`.
- Todas las **esperadas**, al menos 5. Si no, se juntan categorías.
- **Residuo** de una casilla: $\dfrac{O - E}{\sqrt{E}}$. Los que pasan de 2 en valor absoluto señalan dónde está la relación.
- En tablas de $2 \times 2$, `correct = FALSE` quita la corrección de R, y $\chi^2 = z^2$ del contraste de dos proporciones.
- Siempre con recuentos, no con porcentajes. Relación no es causa.
