---
title: 'Tema 3. Tablas y gráficos'
description: Resumen del tema 3 de Estadística para repasar.
sidebar:
  label: '3. Tablas y gráficos'
  order: 3
---

| Frecuencia | Qué cuenta | Fórmula |
|---|---|---|
| Absoluta $n_i$ | veces que sale | suman $n$ |
| Relativa $f_i$ | parte del total | $\dfrac{n_i}{n}$, suman 1 |
| Absoluta acumulada $N_i$ | datos hasta ese valor | $n_1 + \dots + n_i$ |
| Relativa acumulada $F_i$ | parte hasta ese valor | $\dfrac{N_i}{n}$ |

- **Marca de clase:** el punto medio del intervalo, $\dfrac{L_{i-1} + L_i}{2}$.
- **Barras** para cualitativas y discretas con pocos valores; van separadas.
- **Histograma** para continuas; van pegadas y cuenta el **área**. Con intervalos desiguales, altura $= \dfrac{f_i}{a_i}$.
- La **asimetría** se nombra por el lado de la cola larga.
- **Doble entrada:** antes de dividir, piensa entre qué: el total, la fila o la columna.
- Las barras empiezan **en 0**.

| Para | En R |
|---|---|
| Contar | `table(x)` |
| Frecuencias relativas | `prop.table(table(x))` |
| Acumular | `cumsum(table(x))` |
| Agrupar | `cut(x, breaks = c(0, 10, 20), right = FALSE)` |
| Barras e histograma | `barplot(table(x))`, `hist(x)` |
| Doble entrada y porcentajes por filas | `table(x, y)`, `prop.table(table(x, y), 1)` |
