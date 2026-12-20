<script lang="ts">
	import { toggleMode } from 'mode-watcher';
	import { Button } from '#lib/components/ui/button/index.js';
	import { IconMoonStars, IconSun } from '@tabler/icons-svelte';

	const {class: className = '', ...rest} = $props();
</script>

<Button onclick={toggleMode} variant="outline" size="icon" class={className} {...rest}>
	<IconSun
		class="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all! dark:scale-0 dark:-rotate-90"
	/>
	<IconMoonStars
		class="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all! dark:scale-100 dark:rotate-0"
	/>
	<span class="sr-only">Toggle theme</span>
</Button>