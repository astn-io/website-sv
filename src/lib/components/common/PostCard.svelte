<script lang="ts">
	import { resolve } from '$app/paths';
	import { IconCalendar, IconHourglass } from '@tabler/icons-svelte';
	import { Badge } from '../ui/badge/index.ts';
	import * as Card from '../ui/card/index.ts';
	import type { BlogPost } from '#lib/types/blogPost.ts';

	type Props = {
		post: BlogPost;
	};

	const { post }: Props = $props();
</script>

<a
	href={resolve(`blog/${post.slug}`)}
	class="relative transform-gpu hover:-translate-y-1.5 hover:scale-101 transition-transform duration-150 ease-out"
>
	<Card.Root
		class={`group h-full bg-sidebar hover:bg-sidebar-accent transition-colors duration-150 ease-out ${post.cover ? 'pt-0' : ''}`}
	>
		{#if post.cover}
			<div class="bg-amber-500 aspect-video overflow-hidden">
				<enhanced:img
					src={post.cover}
					alt={post.coverAlt}
					class="relative w-full h-full object-cover brightness-100 dark:brightness-80 group-hover:dark:brightness-100 motion-safe:group-hover:scale-104 transition-[filter, transform] duration-300 ease-in-out"
				/>
			</div>
		{/if}
		<Card.Header>
			<Card.Title class="flex flex-col justify-between items-start">
				<p class="text-xl font-semibold truncate mb-1">
					{post.title}
				</p>
				<div class="flex items-center gap-1 -ml-0.5 text-muted-foreground text-xs">
					<IconCalendar class="size-5" />
					<p>January 1st, 2027</p>
				</div>
			</Card.Title>

			<Card.Description class="truncate text-accent-foreground mt-2">
				{post.description}
			</Card.Description>
		</Card.Header>

		<Card.Content class="flex justify-between mt-auto">
			<Badge
				variant="secondary"
				class="bg-indigo-200 text-indigo-500 dark:bg-indigo-800 dark:text-indigo-200"
			>
				[PH] Post Category
			</Badge>
			<div class="flex items-center gap-1 mt-0.75 -ml-0.5 text-muted-foreground text-xs">
				<IconHourglass class="size-4" />
				<p>25 minute read</p>
			</div>
		</Card.Content>
	</Card.Root>
</a>
