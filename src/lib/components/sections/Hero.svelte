<script lang="ts">
	import { resolve } from '$app/paths';
    import Portrait from '../common/Portrait.svelte';
	import Button from '../ui/button/button.svelte';
</script>

<section class="h-dvh w-full max-w-5xl flex gap-10 items-center justify-between">
	<div>
		<h1 class="text-7xl font-bold uppercase">
			<span>Austin</span>
			<span class="text-indigo-700 dark:text-indigo-500">Hagel</span>
		</h1>
		<p class="text-3xl font-light">Developer & Designer</p>
		<hr class="my-5 max-w-md" />
		<p class="max-w-md text-muted-foreground">
			Hello, and welcome to my website. Here you can explore articles I've written, projects I've
			made, or just check out any updates to see what I'm up to.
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