<script>
	import portrait from '#lib/assets/portrait.jpg?enhanced';
</script>

<div
	class="w-100 h-125 flex items-center justify-center border-2 border-accent overflow-hidden rounded-2xl"
>
	<enhanced:img
		src={portrait}
		alt="Austin Hagel"
		sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px)"
		class="object-cover"
	/>
</div>
