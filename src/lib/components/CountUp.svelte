<script lang="ts">
	import { onMount } from 'svelte';

	let { value, decimals = 0, prefix = '', suffix = '' }: { value: number; decimals?: number; prefix?: string; suffix?: string } = $props();

	// SSR and no-JS render the final number; the count-up is pure decoration.
	// svelte-ignore state_referenced_locally
	let shown = $state(value);
	let el: HTMLSpanElement;

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let raf = 0;
		const io = new IntersectionObserver(([e]) => {
			if (!e.isIntersecting) return;
			io.disconnect();
			const t0 = performance.now();
			const dur = 1400;
			const run = (t: number) => {
				const p = Math.min((t - t0) / dur, 1);
				shown = value * (1 - Math.pow(1 - p, 4));
				if (p < 1) raf = requestAnimationFrame(run);
			};
			shown = 0;
			raf = requestAnimationFrame(run);
		}, { threshold: 0.6 });
		io.observe(el);
		return () => {
			io.disconnect();
			cancelAnimationFrame(raf);
		};
	});
</script>

<span bind:this={el} class="tabular-nums"><span class="sr-only">{prefix}{value.toFixed(decimals)}{suffix}</span><span aria-hidden="true">{prefix}{shown.toFixed(decimals)}{suffix}</span></span>
