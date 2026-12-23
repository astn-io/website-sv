import * as db from '#lib/server/blogPosts.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	return {
		post: db.getPosts()
	};
};
