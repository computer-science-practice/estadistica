---
title: 'Topic 16. Correlation and simple linear regression'
description: Summary of Statistics topic 16 for revision.
sidebar:
  label: '16. Correlation and simple linear regression'
  order: 16
---

$$
S_{xy} = \sum xy - n\bar{x}\bar{y} \qquad S_{xx} = \sum x^2 - n\bar{x}^2 \qquad S_{yy} = \sum y^2 - n\bar{y}^2
$$

| What | Formula | In R |
|---|---|---|
| Covariance | $\dfrac{S_{xy}}{n - 1}$ | `cov(x, y)` |
| Correlation | $r = \dfrac{S_{xy}}{\sqrt{S_{xx} \cdot S_{yy}}}$ | `cor(x, y)` |
| Slope | $b = \dfrac{S_{xy}}{S_{xx}}$ | `lm(y ~ x)` |
| Intercept | $a = \bar{y} - b\bar{x}$ | `lm(y ~ x)` |
| Residual | $e = y - \hat{y}$ | `resid(model)` |
| $R^2$ | $1 - \dfrac{SC_R}{S_{yy}} = r^2$ | `summary(model)$r.squared` |
| Prediction | $\hat{y} = a + bx$ | `predict(model, data.frame(x = 4))` |

- $r$ is between −1 and 1 and only measures **linear** relations: always draw the data.
- The line goes through $(\bar{x}, \bar{y})$ and the residuals add up to 0.
- Correlation is not causation: there may be a third variable.
- Do not **extrapolate**: the line works between the $x$ of the data.
