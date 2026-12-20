<script lang="ts">
	import { firstName, lastName, slogan, summary } from '#lib/data/personalBranding.ts';
	import { resolve } from '$app/paths';
    import Portrait from '../common/Portrait.svelte';
	import Button from '../ui/button/button.svelte';
</script>

<section class="h-dvh w-full max-w-5xl flex gap-10 items-center justify-between">
	<div>
		<h1 class="text-7xl font-bold uppercase">
			<span>{firstName}</span>
			<span class="text-indigo-700 dark:text-indigo-500">{lastName}</span>
		</h1>
		<p class="text-3xl font-light">{slogan}</p>
		<hr class="my-5 max-w-md" />
		<p class="max-w-md text-muted-foreground">
			{summary}
		</p>
		<div class="mt-5">
			<Button variant="default" href={resolve('/')}>Learn More</Button>
			<Button variant="secondary" href={resolve('/')}>Contact</Button>
		</div>
	</div>
	<div>
		<Portrait />
	</div>
</section>