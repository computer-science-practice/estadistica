---
title: 'Topic 11. Confidence intervals'
description: Summary of Statistics topic 11 for revision.
sidebar:
  label: '11. Confidence intervals'
  order: 11
---

| We estimate | Interval | Condition |
|---|---|---|
| $\mu$, with known $\sigma$ | $\bar{x} \pm z_{\alpha/2}\dfrac{\sigma}{\sqrt{n}}$ | normal or $n \ge 30$ |
| $\mu$, with unknown $\sigma$ | $\bar{x} \pm t_{\alpha/2}\dfrac{s}{\sqrt{n}}$, with $n - 1$ d. f. | normal or $n \ge 30$ |
| $p$ | $\hat{p} \pm z_{\alpha/2}\sqrt{\dfrac{\hat{p}(1 - \hat{p})}{n}}$ | at least 5 that meet it and 5 that do not |

- **Critical values of the normal:** 1,645 (90 %), 1,96 (95 %) and 2,576 (99 %).
- **95 % confidence:** 95 out of every 100 intervals made this way are right. It is not the probability that $\mu$ is in a given one.
- **More confidence,** wider interval. **More data,** narrower, with $\sqrt{n}$.
- **Sample size:** $n \ge \left(\dfrac{z_{\alpha/2}\,\sigma}{E}\right)^2$ or $n \ge \dfrac{z_{\alpha/2}^2\,p(1 - p)}{E^2}$, rounded up. Without data about $p$, 0,5.
- **In R:** `t.test(x, conf.level = 0.95)$conf.int`; `qnorm(0.975)` and `qt(0.975, n - 1)` for 95 %.
