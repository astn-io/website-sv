/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import * as db from '#lib/server/blogPosts.ts';
import type { PageServerLoad } from './$types';
import rehypeStringify from 'rehype-stringify';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeSanitize from 'rehype-sanitize';
import remarkToc from 'remark-toc';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import { unified } from 'unified';
import { h } from 'hastscript';
import { toString } from 'hast-util-to-string';
import rehypeNormalizeHeadings from '#lib/server/rehypeNormalizeHeadings.ts';

const linkIcon = () =>
	h(
		'svg.icon.icon-tabler.icons-tabler-outline.icon-tabler-link',
		{
			xmlns: 'http://www.w3.org/2000/svg',
			width: 24,
			height: 24,
			viewBox: '0 0 24 24',
			fill: 'none',
			stroke: 'currentColor',
			strokeWidth: 2,
			strokeLinecap: 'round',
			strokeLinejoin: 'round'
		},
		[
			h('path', { stroke: 'none', d: 'M0 0h24v24H0z', fill: 'none' }),
			h('path', { d: 'M9 15l6 -6' }),
			h('path', { d: 'M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464' }),
			h('path', {
				d: 'M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463'
			})
		]
	);

export const load: PageServerLoad = async ({ params }) => {
	const postBody = await unified()
		.use(remarkParse)
		.use(remarkToc)
		.use(remarkGfm)
		.use(remarkRehype)
		.use(rehypeSanitize)
		.use(rehypeNormalizeHeadings)
		.use(rehypeSlug)
		.use(rehypeAutolinkHeadings, {
			behavior: 'wrap',
			content(node) {
				return [
					h('span.text-foreground.hover:text-indigo-600.dark:hover:text-indigo-400.transition-colors.duration-150.ease-out', {title: `Read the “${toString(node)}” section`}, toString(node)),
					h(
						'span.icon.icon-link.inline-flex.align-middle.ml-2.relative.-top-[1px]',
						{
							ariaHidden: 'true'
						},
						[linkIcon()]
					)
				];
			}
		})
		.use(rehypeStringify)
		.process(db.getPost(params.slug)!.body)
		.then((vp) => String(vp));

	return {
		post: db.getPost(params.slug),
		body: postBody
	};
};
