<script lang="ts">
	import '#lib/styles/prose.css';
	import type { PageProps } from './$types';
	import Seperator from '#lib/components/ui/separator/separator.svelte';

	let { data }: PageProps = $props();
</script>

<div class="w-full max-w-6xl">
	<h1 class="text-6xl font-bold">{data.post!.title}</h1>
	<Seperator class="my-5" />
	<div>{@html data.body}</div>
</div>
