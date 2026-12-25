// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'estadistica',
	exerciseTypes: {
		matematica: '@computer-science-practice/toolkit/components/exercises/MathAnswer.astro',
	},
	figures: '@computer-science-practice/toolkit/figures',
	calculator: true,
	parts: [
		{ label: { es: 'Describir datos', en: 'Describing data' }, topics: [1, 2, 3, 4] },
		{ label: { es: 'Probabilidad', en: 'Probability' }, topics: [5, 6, 7, 8, 9] },
		{ label: { es: 'Inferencia', en: 'Inference' }, topics: [10, 11, 12, 13, 14, 15] },
		{ label: { es: 'Regresión', en: 'Regression' }, topics: [16, 17, 18] },
	],
	name: { es: 'Estadística', en: 'Statistics' },
	starlight: { customCss: ['./src/styles/estadistica.css', '@computer-science-practice/toolkit/styles/figures.css'] },
	description: {
		es: 'Estadística para informática: describir datos, probabilidad, variables aleatorias, intervalos de confianza, contrastes, ANOVA y regresión, a mano y con R.',
		en: 'Statistics for computer science: describing data, probability, random variables, confidence intervals, hypothesis tests, ANOVA and regression, by hand and with R.',
	},
});
