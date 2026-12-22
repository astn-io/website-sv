<script lang="ts">
	import { firstName, lastName } from '#lib/data/personalBranding.ts';
	import { writing } from '#lib/data/internalLinks.ts';
	import { type Icon } from '@tabler/icons-svelte';

	const blogIcon: Icon = writing.filter((item) => item.title.toLowerCase() === 'blog')[0].icon!;
	const blogDesc = writing.filter((item) => item.title.toLowerCase() === 'blog')[0].description;
</script>

<svelte:head>
	<title>Blog &ndash; {firstName} {lastName}</title>
</svelte:head>

{const BlogIcon = $derived(blogIcon)}

<section
	class="relative bg-sidebar w-full h-[60vh] flex items-end pb-10 top-0 mb-auto overflow-hidden"
>
	<BlogIcon class="size-250 text-accent-foreground absolute -top-10 -right-45 opacity-10" />
	<div class="max-w-6xl w-full mx-auto">
		<div class="flex flex-row items-center">
			<h1 class="text-8xl font-black">Blog</h1>
		</div>
		<p class="text-muted-foreground text-2xl font-heading mt-2">{blogDesc}</p>
	</div>
</section>

<section>
	<ul>
		<li>
			<a href="#">Blog Post 1</a>
		</li>
		<li>
			<a href="#">Blog Post 2</a>
		</li>
		<li>
			<a href="#">Blog Post 3</a>
		</li>
	</ul>
</section>
