import type { TOPICS } from './content.config';

export type Topic = (typeof TOPICS)[number];

// Labels for the four topic tracks, in the order they're shown.
// The keys must match the `topic` values allowed in src/content.config.ts.
export const TOPIC_INFO: Record<Topic, { code: string; name: string; desc: string }> = {
	theory: {
		code: '01 / theory',
		name: 'CFD theory',
		desc: 'Governing equations, derivations, definitions and chemical kinetics.',
	},
	methods: {
		code: '02 / methods',
		name: 'Methods & solvers',
		desc: 'The Lattice Boltzmann method and getting started with OpenFOAM.',
	},
	cpp: {
		code: '03 / c++',
		name: 'C++ & concurrency',
		desc: 'Modern C++ for solvers: scoped enums, threads and thread safety.',
	},
	infra: {
		code: '04 / infra',
		name: 'Infrastructure',
		desc: 'Running simulations on a private cloud.',
	},
};
