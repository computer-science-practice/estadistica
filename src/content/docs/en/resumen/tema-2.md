---
title: 'Topic 2. First steps with R'
description: Summary of Statistics topic 2 for revision.
sidebar:
  label: '2. First steps with R'
  order: 2
---

| To | Write |
|---|---|
| Store a value | `x <- 5` |
| Create a vector | `c(3, 8, 1)`, `1:10`, `seq(0, 1, by = 0.1)`, `rep(0, 5)` |
| Choose by position | `x[2]`, `x[-1]`, `x[c(1, 3)]` |
| Choose with a condition | `x[x > 10]` |
| Count those that meet it | `sum(x > 10)` |
| Their proportion | `mean(x > 10)` |
| Remove missing values | `mean(x, na.rm = TRUE)` |
| Count missing values | `sum(is.na(x))` |
| Load a table | `read.csv("trips.csv")` |
| See what it is like | `str(trips)`, `head(trips)` |
| One column | `trips$duration` |
| Rows that meet a condition | `trips[trips$district == "Harbour", ]` |
| The mean of each group | `tapply(trips$duration, trips$pass, mean)` |
| Qualitative variable with its order | `factor(x, levels = c("bad", "fair", "good"))` |

- Decimals are written with a **point**, and the comma separates arguments.
- Operations are done on the whole vector at once.
- `TRUE` counts as 1 and `FALSE` as 0.
- `==` compares; `=` and `<-` assign.
- `NA` means "not known" and spreads to calculations.
- `?function` opens the help.
