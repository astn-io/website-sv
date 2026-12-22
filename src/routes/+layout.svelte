<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import '../app.css';
	import SiteNav from '#lib/components/common/SiteNav.svelte';
	import { ModeWatcher } from 'mode-watcher';
	import { slogan, firstName, lastName } from '#lib/data/personalBranding.ts';
	import Footer from '#lib/components/common/Footer.svelte';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{firstName} {lastName} &ndash; {slogan}</title>
</svelte:head>

<ModeWatcher />
<SiteNav />
<main class="flex flex-col items-center justify-center w-full min-h-dvh px-5">
	{@render children()}
</main>
<Footer />
