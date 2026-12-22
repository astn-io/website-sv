<script>
	import portrait from '#lib/assets/portrait.jpg?enhanced';
</script>

<div
	class="w-50 h-50 md:w-100 md:h-125 flex items-center justify-center border-2 border-accent overflow-hidden rounded-full md:rounded-2xl object-top"
>
	<enhanced:img
		src={portrait}
		alt="Austin Hagel"
		sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px)"
		class="object-top"
	/>
</div>
