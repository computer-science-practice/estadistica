---
title: 'Topic 3. Tables and charts'
description: Summary of Statistics topic 3 for revision.
sidebar:
  label: '3. Tables and charts'
  order: 3
---

| Frequency | What it counts | Formula |
|---|---|---|
| Absolute $n_i$ | times it appears | they add up to $n$ |
| Relative $f_i$ | part of the total | $\dfrac{n_i}{n}$, they add up to 1 |
| Cumulative absolute $N_i$ | data up to that value | $n_1 + \dots + n_i$ |
| Cumulative relative $F_i$ | part up to that value | $\dfrac{N_i}{n}$ |

- **Class mark:** the midpoint of the interval, $\dfrac{L_{i-1} + L_i}{2}$.
- **Bars** for qualitative variables and discrete ones with few values; they are separated.
- **Histogram** for continuous ones; the bars touch and the **area** counts. With unequal intervals, height $= \dfrac{f_i}{a_i}$.
- **Skewness** is named after the side of the long tail.
- **Two-way table:** before dividing, think by what: the total, the row or the column.
- Bars start **at 0**.

| To | In R |
|---|---|
| Count | `table(x)` |
| Relative frequencies | `prop.table(table(x))` |
| Accumulate | `cumsum(table(x))` |
| Group | `cut(x, breaks = c(0, 10, 20), right = FALSE)` |
| Bars and histogram | `barplot(table(x))`, `hist(x)` |
| Two-way table and row percentages | `table(x, y)`, `prop.table(table(x, y), 1)` |
