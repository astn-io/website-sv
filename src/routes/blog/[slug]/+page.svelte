<script lang="ts">
	import '#lib/styles/prose.css';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<!--eslint-disable svelte/no-at-html-tags-->
<div class="w-full max-w-4xl">
	<h1 class="text-6xl font-bold mb-20">{data.post!.title}</h1>
	<div class="prose w-full">{@html data.body}</div>
</div>
