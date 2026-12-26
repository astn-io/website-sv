<script lang="ts">
	import { resolve } from '$app/paths';
	import { IconCalendar, IconHourglass } from '@tabler/icons-svelte';
	import { Badge } from '../ui/badge/index.ts';
	import * as Card from '../ui/card/index.ts';

	type Props = {
		title: string;
		description: string | undefined;
		slug: string | undefined;
		cover?: any;
		coverAlt?: string;
	};

	const { title, description, slug, cover, coverAlt }: Props = $props();
</script>

<a
	href={resolve(`blog/${slug}`)}
	class="relative transform-gpu hover:-translate-y-1.5 hover:scale-101 transition-transform duration-150 ease-out"
>
	<Card.Root class="bg-sidebar hover:bg-sidebar-accent transition-colors duration-150 ease-out">
		{#if cover}
			<div class="absolute inset-0 z-30 aspect-video bg-black/35"></div>
			<enanched:img
				src={cover}
				alt={coverAlt}
				class="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40"
			/>
		{/if}
		<Card.Header>
			<div class="flex items-center gap-3 mb-2">
				<Badge
					variant="secondary"
					class="bg-indigo-200 text-indigo-500 dark:bg-indigo-800 dark:text-indigo-200"
				>
					[PH] Post Category
				</Badge>
				<div class="flex items-center gap-1 mt-0.75 -ml-0.5 text-muted-foreground text-xs">
					<IconHourglass class="size-4" />
					<p>25 min</p>
				</div>
			</div>
			<Card.Title class="flex justify-between items-center">
				<p class="text-xl font-semibold truncate">
					{title}
				</p>
			</Card.Title>

			<Card.Description class="truncate text-accent-foreground mt-2">
				{description}
			</Card.Description>
		</Card.Header>

		<Card.Content>
			<div class="flex items-center gap-1 mt-0.75 -ml-0.5 text-muted-foreground text-xs">
				<IconCalendar />
				<p>January 1st, 2027</p>
			</div>
		</Card.Content>
	</Card.Root>
</a>
