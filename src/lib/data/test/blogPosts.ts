import { type BlogPost } from '#lib/types/blogPost.ts';
import blog1Cover from '#lib/data/test/assets/blog-example-cover-1.jpg?enhanced';

export const posts: BlogPost[] = [
	{
		slug: 'hello-world',
		title: 'Hello World',
		description: 'First post',
		publishedAt: '2026-12-01',
		draft: false,
		tags: ['meta', 'test', 'example'],
		body: `## Intro\n\nSome **markdown** here.\n\n## Section 2\n\nwow this is something`,
		cover: blog1Cover,
		coverAlt: ''
	},
	{
		slug: 'making-a-blog-in-sveltekit',
		category: 'Frameworks',
		title: 'Making a Blog in Sveltekit',
		description: 'This is my experience in creating a blog using the popular Sveltekit framework.',
		publishedAt: '2026-12-17',
		draft: false,
		tags: ['sveltekit', 'framework', 'web', 'example'],
		body: `## Contents \n\n## Intro\n\nSome **markdown** here.\n\n_Austin_ sure does love [markdown](https://example.com)\n\n\`\`\`javascript\n\nconst x = 5;\n\n\`\`\`\n\nI sure love some \`code\`\n\nIn fact, I love it so much, \`I might just add some more\`\n\n\n\nIn fact, I love it so much, \`I might just add some more\`\n\n>I also love blockquotes\n\n## Section 2?\n\nYup, it's section two alright.\n\n## Section 3\n\nWow, another section. This is getting pretty wild!\n\n### Subsection\n\n A subsection!? ohmygosh`
	}
];
