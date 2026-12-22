<script lang="ts">
	import { firstName, lastName, slogan } from '#lib/data/personalBranding.ts';
	import { resolve } from '$app/paths';
	import { SiBluesky, SiMastodon, SiX, SiForgejo, SiGithub } from '@icons-pack/svelte-simple-icons';
	import Button from '../ui/button/button.svelte';
	import Logo from './Logo.svelte';
	import { about, projects, writing } from '#lib/data/internalLinks.ts';
	import { type PathnameWithSearchOrHash } from '$app/types';
	import { IconHeart, IconLanguage, IconRss, IconScale, IconShield } from '@tabler/icons-svelte';
	import * as Select from '../ui/select';
	import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<footer class="w-full bg-sidebar flex flex-col items-center justify-center px-5">
	<div class="flex md:flex-row flex-col gap-5 justify-between w-full max-w-6xl py-5">
		<div class="flex flex-col flex-wrap w-fit">
			<div class="flex flex-col">
				<div class="flex items-center -ml-2">
					<Logo hrefDisabled={true} />
					<p class="font-bold text-xl uppercase font-heading">
						<span>{firstName}</span> <span>{lastName}</span>
					</p>
				</div>
				<p
					class="text-muted-foreground text-md font-heading md:text-pretty text-balance max-w-[40ch] -mt-2"
				>
					{slogan}
				</p>
			</div>
			<div class="my-2 -ml-2">
				<ul class="flex gap-1 flex-wrap">
					<li>
						<Button
							variant="ghost"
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
							variant="ghost"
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
							variant="ghost"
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
							variant="ghost"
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
							variant="ghost"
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
		</div>
		<div>
			<p class="text-sm text-accent-foreground uppercase mb-1 tracking-wider font-bold">About</p>
			<ul class="flex flex-col gap-1">
				{#each about as item (item.title)}
					<li>
						<a
							href={resolve(`${item.href as PathnameWithSearchOrHash}`)}
							class="text-md text-muted-foreground hover:text-accent-foreground hover:decoration-0 transition-colors"
						>
							{item.title}
						</a>
					</li>
				{/each}
			</ul>
		</div>
		<div>
			<p class="text-sm text-accent-foreground uppercase mb-1 tracking-wider font-bold">Writing</p>
			<ul class="flex flex-col gap-1">
				{#each writing as item (item.title)}
					<li>
						<a
							href={resolve(`${item.href as PathnameWithSearchOrHash}`)}
							class="text-md text-muted-foreground hover:text-accent-foreground hover:decoration-0 transition-colors"
						>
							{item.title}
						</a>
					</li>
				{/each}
			</ul>
		</div>
		<div>
			<p class="text-sm text-accent-foreground uppercase mb-1 tracking-wider font-bold">Projects</p>
			<ul class="flex flex-col gap-0.5">
				{#each projects as item (item.title)}
					<li>
						<a
							href={resolve(`${item.href as PathnameWithSearchOrHash}`)}
							class="text-md text-muted-foreground hover:text-accent-foreground hover:decoration-0 transition-colors"
						>
							{item.title}
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
	<Separator class="max-w-6xl" />
	<div
		class="flex justify-between items-start md:items-center flex-col-reverse md:flex-row w-full max-w-6xl py-5"
	>
		<div>
			<p class="text-sm text-muted-foreground">&copy; 2026 Austin Hagel</p>
		</div>
		<div>
			<ul class="flex flex-wrap flex-row justify-between md:flex-row gap-0.5 my-5 -ml-3">
				<li>
					<Button
						href={resolve('/')}
						variant="link"
						class="text-muted-foreground hover:text-accent-foreground hover:decoration-0"
					>
						<IconHeart />
						<span>Attributions</span>
					</Button>
				</li>
				<li>
					<Button
						href={resolve('/')}
						variant="link"
						class="text-muted-foreground hover:text-accent-foreground hover:decoration-0"
					>
						<IconRss />
						<span>RSS</span>
					</Button>
				</li>
				<li>
					<Button
						href={resolve('/')}
						variant="link"
						class="text-muted-foreground hover:text-accent-foreground hover:decoration-0"
					>
						<IconShield />
						<span>Privacy</span>
					</Button>
				</li>
				<li>
					<Button
						href={resolve('/')}
						variant="link"
						class="text-muted-foreground hover:text-accent-foreground hover:decoration-0"
					>
						<IconScale />
						<span>Terms</span>
					</Button>
				</li>
			</ul>
		</div>
		<div class="flex flex-col gap-2 items-end">
			<Select.Root type="single" name="language">
				<Select.Trigger>
					<Select.Value>
						<IconLanguage />
						<span>Language</span>
					</Select.Value>
				</Select.Trigger>
				<Select.Content>
					<Select.Label>Languages</Select.Label>
					<Select.Item value="english" label="English">🇺🇸 English</Select.Item>
					<Select.Item value="french" label="French">🇫🇷 French</Select.Item>
				</Select.Content>
			</Select.Root>
		</div>
	</div>
</footer>
