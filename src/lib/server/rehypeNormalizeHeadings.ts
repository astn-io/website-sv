import type { Root } from 'hast';
import { shiftHeading } from 'hast-util-shift-heading';
import { headingRank } from 'hast-util-heading-rank';
import { visit } from 'unist-util-visit';

export interface Options {
	target?: number;
}

export default function rehypeNormalizeHeadings(options: Options = {}) {
	const target = options.target ?? 2;
	return (tree: Root): void => {
		let min = Infinity;
		visit(tree, 'element', (node) => {
			const rank = headingRank(node);
			if (rank !== undefined && rank < min) min = rank;
		});
		if (min === Infinity) return;
		const delta = target - min;
		if (delta !== 0) shiftHeading(tree, delta);
	};
}
