<script lang="ts">
	import type { PageProps } from './$types';
	import { firstName, lastName } from '#lib/data/personalBranding.ts';
	import { writing } from '#lib/data/internalLinks.ts';
	import { type Icon } from '@tabler/icons-svelte';
	import { resolve } from '$app/paths';
	import coverImage from '#lib/assets/images/writing-blog-cover.jpg?enahnced';
	import PostCard from '#lib/components/common/PostCard.svelte';

	const blogIcon: Icon = writing.filter((item) => item.title.toLowerCase() === 'blog')[0].icon!;
	const blogDesc = writing.filter((item) => item.title.toLowerCase() === 'blog')[0].description;

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Blog &ndash; {firstName} {lastName}</title>
</svelte:head>

{const BlogIcon = $derived(blogIcon)}

<section class="relative w-full h-[60vh] flex items-end pb-10 top-0 mb-auto overflow-hidden">
	<BlogIcon class="size-250 text-accent-foreground absolute -top-10 -right-45 opacity-10" />
	<enhanced:img
		src={coverImage}
		class="-z-10 absolute left-0 top-0 h-full w-full bg-background"
		sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
		alt=""
	/>
	<div class="content-[''] absolute w-full h-full left-0 top-0 bg-background -z-5 opacity-80"></div>
	<div class="max-w-6xl w-full mx-auto  px-5">
		<div class="flex flex-row items-center">
			<h1 class="text-8xl font-black">Blog</h1>
		</div>
		<p class="text-muted-foreground text-2xl font-heading mt-2">{blogDesc}</p>
	</div>
</section>

<section class="my-auto w-full max-w-6xl px-5">
	<ul class="flex flex-col gap-5 w-full my-10">
		{#each data.post as post (post.title)}
			<li>
				<PostCard title={post.title} description={post.description} slug={post.slug} />
			</li>
		{/each}
	</ul>
</section>
