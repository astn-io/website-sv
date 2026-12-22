<script lang="ts">
	import { resolve } from '$app/paths';
	import { firstName, lastName, slogan, summary } from '#lib/data/personalBranding.ts';
	import Portrait from '../common/Portrait.svelte';
	import Button from '../ui/button/button.svelte';

	import { SiBluesky, SiForgejo, SiGithub, SiMastodon, SiX } from '@icons-pack/svelte-simple-icons';
	import { IconArrowNarrowDownDashed } from '@tabler/icons-svelte';
</script>

<section
	class="h-dvh w-full max-w-6xl flex flex-col gap-5 md:gap-10 items-center justify-between pt-10 px-5"
>
	<div
		class="flex flex-col-reverse md:flex-row items-center justify-between w-full mt-auto my-auto"
	>
		<div class="flex flex-col md:items-start items-center">
			<h1 class="md:mt-0 mt-5 text-4xl md:text-7xl font-black uppercase tracking-tight">
				<span>{firstName}</span>
				<span class="text-indigo-800 dark:text-indigo-500">{lastName}</span>
			</h1>
			<p class="text-2xl md:text-3xl font-light text-muted-foreground font-heading">
				{slogan}
			</p>
			<hr class="w-full my-3 md:my-5" />
			<p
				class="w-full md:max-w-[54ch] text-pretty md:text-wrap text-muted-foreground md:text-start text-center"
			>
				{summary}
			</p>
			<div class="flex flex-wrap items-center justify-center mt-5 gap-2">
				<Button variant="default" href={resolve('/')}>View My Projects</Button>
				<Button variant="secondary" href={resolve('/')}>Read My Articles</Button>
			</div>
		</div>
		<div>
			<Portrait />
		</div>
	</div>

	<hr class="w-full max-w-6xl mx-auto" />

	<div>
		<ul class="flex gap-5">
			<li>
				<Button
					variant="outline"
					size="icon"
					aria-label="Bluesky"
					href="https://example.com"
					class="text-muted-foreground"
				>
					<SiBluesky />
				</Button>
			</li>
			<li>
				<Button
					variant="outline"
					size="icon"
					aria-label="Mastodon"
					href="https://example.com"
					class="text-muted-foreground"
				>
					<SiMastodon />
				</Button>
			</li>
			<li>
				<Button
					variant="outline"
					size="icon"
					aria-label="X"
					href="https://example.com"
					class="text-muted-foreground"
				>
					<SiX />
				</Button>
			</li>
			<li>
				<Button
					variant="outline"
					size="icon"
					aria-label="Forgejo"
					href="https://example.com"
					class="text-muted-foreground"
				>
					<SiForgejo />
				</Button>
			</li>
			<li>
				<Button
					variant="outline"
					size="icon"
					aria-label="Github"
					href="https://example.com"
					class="text-muted-foreground"
				>
					<SiGithub />
				</Button>
			</li>
		</ul>
	</div>
	<div>
		<Button
			href="#about"
			variant="ghost"
			class="flex flex-col text-muted-foreground text-xs py-10 rounded-full"
		>
			<span>View More</span>
			<IconArrowNarrowDownDashed class="size-4 motion-safe:animate-bounce" />
		</Button>
	</div>
</section>
