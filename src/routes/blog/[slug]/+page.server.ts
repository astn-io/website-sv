import * as db from '#lib/server/blogPosts.ts';
import type { PageServerLoad } from './$types';
import rehypeStringify from 'rehype-stringify';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';

export const load: PageServerLoad = async ({ params }) => {
	const postBody = await unified()
		.use(remarkParse)
		.use(remarkRehype)
		.use(rehypeStringify)
		.process(db.getPost(params.slug)!.body)
		.then((vp) => String(vp));

	return {
		post: db.getPost(params.slug),
		body: postBody
	};
};
