<script lang="ts">
	import { IconHome, type Icon } from '@tabler/icons-svelte';
	import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';
	import { navigationMenuTriggerStyle } from '#lib/components/ui/navigation-menu/navigation-menu-trigger.svelte';
	import { about, projects, writing } from '#lib/data/internalLinks.ts';
	import ModeToggle from './ModeToggle.svelte';
	import Logo from './Logo.svelte';
	import * as Sheet from '#lib/components/ui/sheet/index.js';
	import { buttonVariants } from '#lib/components/ui/button/index.js';
	import Menu2 from '@tabler/icons-svelte/icons/menu-2';
	import { firstName, lastName, slogan } from '#lib/data/personalBranding.ts';
	import { resolve } from '$app/paths';
	import { type PathnameWithSearchOrHash } from '$app/types';

	// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call
	const homeLinkClass = navigationMenuTriggerStyle();
</script>

{#snippet ListItem({
	title,
	content,
	href,
	icon
}: {
	title: string;
	content: string;
	href: string;
	icon?: Icon;
})}
	{const ItemIcon = $derived(icon)}
	<li>
		<NavigationMenu.Link {href}>
			<div class="flex flex-col gap-1 text-sm">
				<div class="leading-none font-medium flex flex-row gap-2">
					<ItemIcon />
					<span>{title}</span>
				</div>
				<div class="line-clamp-2 text-muted-foreground">{content}</div>
			</div>
		</NavigationMenu.Link>
	</li>
{/snippet}

{#snippet MobileNavItem({ title, href, icon }: { title: string; href: string; icon?: Icon })}
	{const ItemIcon = $derived(icon)}
	<li>
		<a href={resolve(`${href as PathnameWithSearchOrHash}`)}>
			<div class="flex flex-col gap-1 text-sm">
				<div class="leading-none font-medium flex flex-row gap-2 items-center">
					<ItemIcon class="bg-muted size-8 p-1.5 rounded-xl" />
					<p>{title}</p>
				</div>
			</div>
		</a>
	</li>
{/snippet}

<header class="w-full max-w-none px-5 py-2 bg-transparent fixed top-0 z-50">
	<div class="max-w-6xl flex flex-row mx-auto align-middle">
		<Logo class="-ml-2" />
		<NavigationMenu.Root class="mr-auto md:flex hidden">
			<NavigationMenu.List>
				<NavigationMenu.Item>
					<NavigationMenu.Link href="/" class={homeLinkClass}>Home</NavigationMenu.Link>
					<NavigationMenu.Trigger>About</NavigationMenu.Trigger>
					<NavigationMenu.Content>
						<ul class="grid w-100 gap-2 md:w-125 md:grid-cols-2 lg:w-150">
							{#each about as aboutItem (aboutItem.title)}
								{@render ListItem({
									href: aboutItem.href,
									title: aboutItem.title,
									content: aboutItem.description,
									icon: aboutItem.icon
								})}
							{/each}
						</ul>
					</NavigationMenu.Content>
				</NavigationMenu.Item>
				<NavigationMenu.Item class="hidden md:flex">
					<NavigationMenu.Trigger>Writing</NavigationMenu.Trigger>
					<NavigationMenu.Content>
						<ul class="grid w-100 gap-2 md:w-125 md:grid-cols-2 lg:w-150">
							{#each writing as writingItem (writingItem.title)}
								{@render ListItem({
									href: writingItem.href,
									title: writingItem.title,
									content: writingItem.description,
									icon: writingItem.icon
								})}
							{/each}
						</ul>
					</NavigationMenu.Content>
				</NavigationMenu.Item>
				<NavigationMenu.Item>
					<NavigationMenu.Trigger>Projects</NavigationMenu.Trigger>
					<NavigationMenu.Content>
						<ul class="grid w-100 gap-2 md:w-125 md:grid-cols-2 lg:w-150">
							{#each projects as project (project.title)}
								{@render ListItem({
									href: project.href,
									title: project.title,
									content: project.description,
									icon: project.icon
								})}
							{/each}
						</ul>
					</NavigationMenu.Content>
				</NavigationMenu.Item>
			</NavigationMenu.List>
		</NavigationMenu.Root>
		<ModeToggle class="hidden md:flex my-auto" />
		<div class="md:hidden ml-auto">
			<Sheet.Root>
				<Sheet.Trigger class={`ml-auto ${buttonVariants({ variant: 'ghost', size: 'icon' })}`}>
					<Menu2 class="size-5 -mr-2" />
				</Sheet.Trigger>
				<Sheet.Content side="right">
					<Sheet.Header>
						<Sheet.Title class="flex items-center justify-start gap-2 -ml-1.5">
							<Logo />
							<div class="flex flex-col">
								<p><span>{firstName}</span> <span>{lastName}</span></p>
								<p class="text-xs text-muted-foreground -mt-0.5">{slogan}</p>
							</div>
						</Sheet.Title>
					</Sheet.Header>
					<nav class="px-6 my-auto">
						<ul class="flex flex-col gap-5">
							<li>
								<a href={resolve(`/`)}>
									<div class="flex flex-col gap-1 text-sm">
										<div class="leading-none font-medium flex flex-row gap-2 items-center">
											<IconHome class="bg-muted size-8 p-1.5 rounded-xl" />
											<p>Home</p>
										</div>
									</div>
								</a>
							</li>
							<li>
								<p class="text-md font-bold text-muted-foreground">About</p>
								<ul class="flex flex-col gap-2 mt-2">
									{#each about as item (item.title)}
										{@render MobileNavItem({
											title: item.title,
											href: item.href,
											icon: item.icon
										})}
									{/each}
								</ul>
							</li>
							<li>
								<p class="text-md font-bold text-muted-foreground">Writing</p>
								<ul class="flex flex-col gap-2 mt-2">
									{#each writing as item (item.title)}
										{@render MobileNavItem({
											title: item.title,
											href: item.href,
											icon: item.icon
										})}
									{/each}
								</ul>
							</li>
							<li>
								<p class="text-md font-bold text-muted-foreground">Projects</p>
								<ul class="flex flex-col gap-2 mt-2">
									{#each projects as item (item.title)}
										{@render MobileNavItem({
											title: item.title,
											href: item.href,
											icon: item.icon
										})}
									{/each}
								</ul>
							</li>
						</ul>
					</nav>
					<ModeToggle class="ml-4 mt-auto mb-4" />
				</Sheet.Content>
			</Sheet.Root>
		</div>
	</div>
</header>
