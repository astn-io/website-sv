<script lang="ts">
	import { resolve } from '$app/paths';
	import { firstName, lastName, slogan, summary } from '#lib/data/personalBranding.ts';
	import Portrait from '../common/Portrait.svelte';
	import Button from '../ui/button/button.svelte';

	import { SiBluesky, SiForgejo, SiGithub, SiMastodon, SiX } from '@icons-pack/svelte-simple-icons';
</script>

<section class="h-dvh w-full max-w-5xl flex flex-col gap-10 items-center justify-between">
	<div class="flex flex-row items-center justify-between w-full mt-auto my-auto">
		<div>
			<h1 class="text-7xl font-bold uppercase">
				<span>{firstName}</span>
				<span class="text-indigo-700 dark:text-indigo-500">{lastName}</span>
			</h1>
			<p class="text-3xl font-medium text-muted-foreground">
				<i>
					{slogan}
				</i>
			</p>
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
	</div>
	<hr class="w-full max-w-5xl mx-auto" />
	<div class="mb-10">
		<ul class="flex gap-5">
			<li>
				<Button variant="outline" size="icon" aria-label="Bluesky" href="https://example.com">
					<SiBluesky />
				</Button>
			</li>
			<li>
				<Button variant="outline" size="icon" aria-label="Mastodon" href="https://example.com">
					<SiMastodon />
				</Button>
			</li>
			<li>
				<Button variant="outline" size="icon" aria-label="X" href="https://example.com">
					<SiX />
				</Button>
			</li>
			<li>
				<Button variant="outline" size="icon" aria-label="Forgejo" href="https://example.com">
					<SiForgejo />
				</Button>
			</li>
			<li>
				<Button variant="outline" size="icon" aria-label="Github" href="https://example.com">
					<SiGithub />
				</Button>
			</li>
		</ul>
	</div>
</section>
