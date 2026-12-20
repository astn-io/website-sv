<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import '../app.css';
	import SiteNav from '#lib/components/common/SiteNav.svelte';
	import { ModeWatcher } from 'mode-watcher';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<ModeWatcher />
<SiteNav />
<main class="flex flex-col items-center justify-center w-full min-h-dvh">
	{@render children()}
</main>
