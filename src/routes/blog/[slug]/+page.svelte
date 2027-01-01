<script lang="ts">
	import { Badge } from '#lib/components/ui/badge/index.ts';
	import '#lib/styles/prose.css';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div class="flex flex-col items-start justify-center w-full bg-sidebar min-h-[40vh]">
	<div class="max-w-4xl w-full mx-auto mt-20 py-10 px-5">
		{#if data.post?.category}
			<Badge
				class="mb-3 text-sm text-indigo-500 bg-indigo-200 dark:text-indigo-300 dark:bg-indigo-900"
			>
				{data.post.category}
			</Badge>
		{/if}
		<h1 class="text-6xl font-black">{data.post!.title}</h1>
		<p class="text-2xl text-muted-foreground mt-5">{data.post!.description}</p>
	</div>
</div>
<!--eslint-disable svelte/no-at-html-tags-->
<div class="prose w-full max-w-4xl mt-10 mb-20 px-5">{@html data.body}</div>
