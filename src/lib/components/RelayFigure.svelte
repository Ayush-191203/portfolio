<script lang="ts">
	// Hairline "relay": a hub with four branches; the path to the leaf under the pointer lights hop by hop,
	// like a planner routing a query through agents. Loaded only when scrolled near, so it costs nothing up front.
	import { onMount } from 'svelte';
	import { theme } from '#lib/theme.svelte.ts';

	type Fig = { update: (o: { theme?: 'light' | 'dark' }) => void; destroy: () => void };
	let el: HTMLDivElement;
	let fig = $state<Fig | null>(null);

	onMount(() => {
		let gone = false;
		const io = new IntersectionObserver(
			async (es) => {
				if (!es.some((e) => e.isIntersecting)) return;
				io.disconnect();
				const { relay } = await import('@lucasmarkes/hairline');
				if (gone) return;
				fig = relay(el, {
					intensity: 0.55,
					play: true,
					theme: theme.value,
					label: 'Line drawing of a hub routing a request hop by hop to one of four branches of agents'
				});
			},
			{ rootMargin: '300px 0px' }
		);
		io.observe(el);
		return () => {
			gone = true;
			io.disconnect();
			fig?.destroy();
		};
	});

	$effect(() => {
		fig?.update({ theme: theme.value });
	});
</script>

<div bind:this={el} class="hairline-ink aspect-[5/4] w-full"></div>
