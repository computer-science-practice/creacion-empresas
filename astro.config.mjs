// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'creacion-empresas',
	parts: [
		{ label: { es: 'Emprender', en: 'Starting up' }, topics: [1, 2, 3] },
		{ label: { es: 'Del problema a la solución', en: 'From problem to solution' }, topics: [4, 5, 6, 7, 8] },
		{ label: { es: 'El modelo de negocio', en: 'The business model' }, topics: [9, 10, 11] },
		{ label: { es: 'Los números', en: 'The numbers' }, topics: [12, 13, 14, 15] },
	],
	figures: '@computer-science-practice/toolkit/figures/empresa/figure.js',
	name: { es: 'Creación de Empresas', en: 'Entrepreneurship' },
	starlight: {
		customCss: [
			'@computer-science-practice/toolkit/styles/uml.css',
			'@computer-science-practice/toolkit/styles/empresa.css',
			'@computer-science-practice/toolkit/styles/figures.css',
			'./src/styles/creacion-empresas.css',
		],
	},
	description: {
		es: 'Cómo se crea una empresa innovadora: emprender con incertidumbre, validar el problema y la solución con clientes, el modelo de negocio, la demanda, los costes, la tesorería y la financiación.',
		en: 'How an innovative company is created: starting up under uncertainty, validating the problem and the solution with customers, the business model, demand, costs, cash flow and funding.',
	},
});
