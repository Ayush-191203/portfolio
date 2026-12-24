<script lang="ts">
	import { onMount } from 'svelte';
	import { onFirstInteraction } from '#lib/interaction.ts';
	import { theme } from '#lib/theme.svelte.ts';

	let canvas: HTMLCanvasElement;
	let ready = $state(false);
	let api: { setTheme: (d: boolean) => void; dispose: () => void } | null = null;

	function canWebGL() {
		try {
			const cached = sessionStorage.getItem('webgl');
			if (cached) return cached === '1';
		} catch {
			/* ignore */
		}
		let ok = false;
		try {
			const c = document.createElement('canvas');
			const gl = c.getContext('webgl2') || c.getContext('webgl');
			if (gl) {
				const ext = gl.getExtension('WEBGL_debug_renderer_info');
				const r = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
				// software rasterisers make a decorative scene janky; keep the static orb instead
				ok = !/swiftshader|llvmpipe|software|basic render/i.test(r) || localStorage.getItem('force3d') === '1';
				gl.getExtension('WEBGL_lose_context')?.loseContext();
			}
		} catch {
			ok = false;
		}
		try {
			sessionStorage.setItem('webgl', ok ? '1' : '0');
		} catch {
			/* ignore */
		}
		return ok;
	}

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let disposed = false;
		const cancel = onFirstInteraction(async () => {
			if (!canWebGL()) return;
			const { createEmbeddingSpace } = await import('#lib/three/embeddingSpace.ts');
			if (disposed) return;
			api = createEmbeddingSpace(canvas, { dark: theme.value === 'dark' });
			requestAnimationFrame(() => (ready = true));
		});
		return () => {
			disposed = true;
			cancel();
			api?.dispose();
		};
	});

	$effect(() => {
		const dark = theme.value === 'dark';
		api?.setTheme(dark);
	});
</script>

<div class="pointer-events-none absolute inset-0" aria-hidden="true">
	<!-- static stand-in: visible until (or instead of) the WebGL scene -->
	<div class="orb absolute top-[38%] left-1/2 size-[min(70vw,420px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-1000 {ready ? 'opacity-0' : 'opacity-45'}"></div>
	<canvas bind:this={canvas} class="absolute inset-0 size-full [mask-image:radial-gradient(closest-side,#000_62%,transparent)] transition-opacity duration-[1400ms] {ready ? 'opacity-100' : 'opacity-0'}"></canvas>
</div>
