<script lang="ts">
	import { resolve } from '$app/paths';
	import { Badge } from '../ui/badge/index.ts';
	import { Button } from '../ui/button/index.ts';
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

<Card.Root>
	{#if cover}
		<div class="absolute inset-0 z-30 aspect-video bg-black/35"></div>
		<enanched:img
			src={cover}
			alt={coverAlt}
			class="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40"
		/>
	{/if}
	<Card.Header>
		<Card.Title>{title}</Card.Title>
		<Card.Description>{description}</Card.Description>
		<Card.Action>
			<Badge variant="secondary">[PH] Post Category</Badge>
		</Card.Action>
	</Card.Header>
	<Card.Footer>
		<Button href={resolve(`blog/${slug}`)} class="w-full" variant="secondary">View Post</Button>
	</Card.Footer>
</Card.Root>
