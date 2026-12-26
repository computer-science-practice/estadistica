# Statistics

The Statistics course of **Computer Science Practice**, a project with study material for the
Computer Engineering degree. It goes from describing data to drawing conclusions from them:
probability, inference and regression, by hand and with R. The content follows the curricula of
Spanish universities.

Website: https://computer-science-practice.github.io/estadistica/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with worked examples, plots and R code with its output. |
| Concepts | One card per concept: measures, distributions, tests… |
| Summary | A condensed version of each topic, for revision. |
| Tables and data | The normal, Student's t, chi-squared and F tables, computed with R, and the data used in the syllabus, to download. |
| Exercises | About 100 per topic (60 in the first two), at three levels, with hints and instant marking, and an exam per topic. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Resources | Videos, open books and external tools. |
| References | Where the material comes from, with the subject's bibliography. |

Everything is available in Spanish and English. Spanish is the reference version.

## Syllabus

Eighteen topics in four blocks:

**Describing data**

1. [Population, sample and types of sampling](https://computer-science-practice.github.io/estadistica/en/temario/tema-1/)
2. [First steps with R](https://computer-science-practice.github.io/estadistica/en/temario/tema-2/)
3. [Tables and charts](https://computer-science-practice.github.io/estadistica/en/temario/tema-3/)
4. [Measures of centre, spread and position](https://computer-science-practice.github.io/estadistica/en/temario/tema-4/)

**Probability**

5. [Events, counting and probability](https://computer-science-practice.github.io/estadistica/en/temario/tema-5/)
6. [Conditional probability and Bayes' theorem](https://computer-science-practice.github.io/estadistica/en/temario/tema-6/)
7. [Random variables: expectation and variance](https://computer-science-practice.github.io/estadistica/en/temario/tema-7/)
8. [Discrete models: binomial, geometric and Poisson](https://computer-science-practice.github.io/estadistica/en/temario/tema-8/)
9. [Continuous models: uniform, exponential and normal](https://computer-science-practice.github.io/estadistica/en/temario/tema-9/)

**Inference**

10. [Distribution of the mean and the central limit theorem](https://computer-science-practice.github.io/estadistica/en/temario/tema-10/)
11. [Confidence intervals](https://computer-science-practice.github.io/estadistica/en/temario/tema-11/)
12. [Hypothesis testing](https://computer-science-practice.github.io/estadistica/en/temario/tema-12/)
13. [Two-sample tests](https://computer-science-practice.github.io/estadistica/en/temario/tema-13/)
14. [Contingency tables and the chi-squared test](https://computer-science-practice.github.io/estadistica/en/temario/tema-14/)
15. [Analysis of variance (ANOVA)](https://computer-science-practice.github.io/estadistica/en/temario/tema-15/)

**Regression**

16. [Correlation and simple linear regression](https://computer-science-practice.github.io/estadistica/en/temario/tema-16/)
17. [Inference and diagnostics in regression](https://computer-science-practice.github.io/estadistica/en/temario/tema-17/)
18. [Multiple linear regression](https://computer-science-practice.github.io/estadistica/en/temario/tema-18/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← exercises (one YAML file each, in both languages)
astro.config.mjs         ← course configuration
```

Formulas are written in LaTeX between dollar signs (`$x^2$`, or `$$ … $$` as a separate block), and
plots are drawn at build time from their data. The Ribabici data, in `public/datos/`, are invented.
The shared configuration, header, footer and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
