import { posts } from '#lib/data/test/blogPosts.ts';

export function getPosts() {
	return posts
		.filter((p) => p.draft === false)
		.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPost(slug: string) {
	return posts.find((p) => p.slug === slug && !p.draft);
}

export function getPostsByTag(tag: string) {
	return getPosts().filter((p) => p.tags?.includes(tag));
}
