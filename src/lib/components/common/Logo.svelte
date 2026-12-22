<script lang="ts">
	import { resolve } from '$app/paths';
	import logoDark from '#lib/assets/logo-dark.svg?enhanced';
	import logoLight from '#lib/assets/logo-light.svg?enhanced';

	const { hrefDisabled = false, class: className = '', ...rest } = $props();
</script>

{#if hrefDisabled}
	<div
		class={`${className} h-10 w-10 flex items-center justify-center p-2 outline-2 rounded-full outline-transparent bg-transparent`}
		{...rest}
	>
		<enhanced:img src={logoDark} alt="Austin Hagel" class="hidden dark:flex" />
		<enhanced:img src={logoLight} alt="Austin Hagel" class="flex dark:hidden" />
		<p class="sr-only">Austin Hagel</p>
	</div>
{:else}
	<a
		href={resolve('/')}
		class={`${className} h-10 w-10 flex items-center justify-center p-2 outline-2 rounded-full outline-transparent bg-transparent hover:outline-indigo-500 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-outline-color transition-bg duration-150 ease-out`}
		{...rest}
	>
		<enhanced:img src={logoDark} alt="Austin Hagel" class="hidden dark:flex" />
		<enhanced:img src={logoLight} alt="Austin Hagel" class="flex dark:hidden" />
		<p class="sr-only">Austin Hagel</p>
	</a>
{/if}
