---
title: 'Topic 17. Inference and diagnostics in regression'
description: Summary of Statistics topic 17 for revision.
sidebar:
  label: '17. Inference and diagnostics in regression'
  order: 17
---

| What | Formula ($n - 2$ degrees of freedom) | In R |
|---|---|---|
| Residual standard error | $s_e = \sqrt{\dfrac{SC_R}{n - 2}}$ | `sigma(model)` |
| Standard error of the slope | $s_b = \dfrac{s_e}{\sqrt{S_{xx}}}$ | `Std. Error` |
| Test of $\beta_1 = 0$ | $t = \dfrac{b}{s_b}$ | `summary(model)` |
| Interval for $\beta_1$ | $b \pm t_{\alpha/2} \cdot s_b$ | `confint(model)` |
| Mean for $x_0$ | $\hat{y}_0 \pm t_{\alpha/2} \cdot s_e\sqrt{\dfrac{1}{n} + \dfrac{(x_0 - \bar{x})^2}{S_{xx}}}$ | `interval = "confidence"` |
| One case with $x_0$ | $\hat{y}_0 \pm t_{\alpha/2} \cdot s_e\sqrt{1 + \dfrac{1}{n} + \dfrac{(x_0 - \bar{x})^2}{S_{xx}}}$ | `interval = "prediction"` |

- **Model:** $y = \beta_0 + \beta_1x + \varepsilon$, with independent, normal errors of mean 0 and equal variance.
- **Residuals against fitted values:** curve, lack of linearity; funnel, non-constant variance; shapeless, fine.
- **Q-Q plot:** points on the line, normality.
- A small p-value says that there is a relation; $R^2$, whether it is strong.
