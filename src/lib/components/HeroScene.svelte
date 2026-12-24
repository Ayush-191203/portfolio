<script lang="ts">
	import { onMount } from 'svelte';
	import { onFirstInteraction } from '#lib/interaction.ts';
	import { theme } from '#lib/theme.svelte.ts';

	// deterministic clustered dots + nearest-neighbour links for the no-WebGL fallback
	const fallback = (() => {
		let s = 7;
		const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
		const centers = [
			[130, 140],
			[270, 120],
			[300, 250],
			[170, 280],
			[210, 200]
		];
		const dots: [number, number, number, boolean][] = [];
		centers.forEach(([cx, cy], c) => {
			for (let i = 0; i < 26; i++) {
				const a = rnd() * Math.PI * 2;
				const r = Math.sqrt(rnd()) * 52;
				dots.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1.2 + rnd() * 1.6, c < 2 && rnd() > 0.35]);
			}
		});
		const links: [number, number, number, number][] = [];
		dots.forEach((p, i) => {
			let best = -1;
			let bd = Infinity;
			dots.forEach((q, j) => {
				const d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
				if (j !== i && d < bd) {
					bd = d;
					best = j;
				}
			});
			if (best > i) links.push([p[0], p[1], dots[best][0], dots[best][1]]);
		});
		return { dots, links };
	})();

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
				// software rasterisers make a decorative scene janky; keep the static point field instead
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
	<!-- static stand-in: the same clustered point field, drawn flat, visible until (or instead of) the WebGL scene -->
	<svg viewBox="0 0 400 400" class="absolute top-[38%] left-1/2 size-[min(86vw,460px)] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-1000 {ready ? 'opacity-0' : 'opacity-100'}">
		{#each fallback.links as l, i (i)}<line x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} stroke="var(--accent)" stroke-opacity="0.18" stroke-width="0.8" />{/each}
		{#each fallback.dots as d, i (i)}<circle cx={d[0]} cy={d[1]} r={d[2]} fill={d[3] ? 'var(--accent)' : 'var(--text-3)'} fill-opacity={d[3] ? 0.75 : 0.45} />{/each}
	</svg>
	<canvas bind:this={canvas} class="absolute inset-0 size-full [mask-image:radial-gradient(closest-side,#000_62%,transparent)] transition-opacity duration-[1400ms] {ready ? 'opacity-100' : 'opacity-0'}"></canvas>
</div>
