---
title: 'Tema 2. Primeros pasos con R'
description: Resumen del tema 2 de Estadística para repasar.
sidebar:
  label: '2. Primeros pasos con R'
  order: 2
---

| Para | Se escribe |
|---|---|
| Guardar un valor | `x <- 5` |
| Crear un vector | `c(3, 8, 1)`, `1:10`, `seq(0, 1, by = 0.1)`, `rep(0, 5)` |
| Elegir por posición | `x[2]`, `x[-1]`, `x[c(1, 3)]` |
| Elegir con una condición | `x[x > 10]` |
| Contar los que cumplen algo | `sum(x > 10)` |
| Su proporción | `mean(x > 10)` |
| Quitar los que faltan | `mean(x, na.rm = TRUE)` |
| Contar los que faltan | `sum(is.na(x))` |
| Cargar una tabla | `read.csv("viajes.csv")` |
| Ver cómo es | `str(viajes)`, `head(viajes)` |
| Una columna | `viajes$duracion` |
| Filas que cumplen algo | `viajes[viajes$barrio == "Puerto", ]` |
| La media de cada grupo | `tapply(viajes$duracion, viajes$abono, mean)` |
| Variable cualitativa con su orden | `factor(x, levels = c("mal", "regular", "bien"))` |

- Los decimales van con **punto**, y la coma separa argumentos.
- Las operaciones se hacen con todo el vector a la vez.
- `TRUE` cuenta como 1 y `FALSE`, como 0.
- `==` compara; `=` y `<-` asignan.
- `NA` es "no se sabe" y se contagia a los cálculos.
- `?función` abre la ayuda.
