<script lang="ts">
	import { onMount } from 'svelte';
	import Icon from './Icon.svelte';

	// Illustrative trace of the retrieval pipeline I build (steps mirror the resume's RAG system).
	const steps = [
		{ k: 'embed', d: 'query → 1024-d vector' },
		{ k: 'hybrid search', d: 'dense HNSW ∥ keyword → RRF' },
		{ k: 'rerank', d: 'cross-encoder, top-k' },
		{ k: 'adaptive-k', d: 'MMR diversify, trim context' },
		{ k: 'verify', d: 'every [c#] checked against source' }
	];
	const answer = 'Within 72 hours of becoming aware of it, where feasible';

	let step = $state(steps.length + 1); // SSR / reduced motion: show the finished trace
	let typed = $state(answer.length);

	onMount(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let t = 0;
		let stopped = false;
		step = 0;
		typed = 0;
		const tick = () => {
			if (stopped) return;
			if (step <= steps.length) {
				step++;
				t = window.setTimeout(tick, step > steps.length ? 250 : 650);
			} else if (typed < answer.length) {
				typed = Math.min(answer.length, typed + 2);
				t = window.setTimeout(tick, 28);
			} else {
				t = window.setTimeout(() => {
					step = 0;
					typed = 0;
					tick();
				}, 4200);
			}
		};
		t = window.setTimeout(tick, 900);
		return () => {
			stopped = true;
			clearTimeout(t);
		};
	});
</script>

<div class="glass edge w-full rounded-2xl !bg-[color-mix(in_oklab,var(--surface-solid)_90%,transparent)] p-4 font-mono text-[12px] leading-relaxed shadow-lg sm:p-5">
	<div class="mb-3 flex items-center justify-between">
		<div class="flex items-center gap-1.5" aria-hidden="true">
			<span class="size-2.5 rounded-full bg-[#ff5f57]/80"></span>
			<span class="size-2.5 rounded-full bg-[#febc2e]/80"></span>
			<span class="size-2.5 rounded-full bg-[#28c840]/80"></span>
		</div>
		<span class="text-[10.5px] tracking-wide text-fg-3">rag-trace · illustrative</span>
	</div>
	<p class="text-fg-2"><span class="text-accent-text">❯ query</span> How fast must a personal-data breach be reported?</p>
	<ol class="mt-3 space-y-1.5" aria-label="Retrieval pipeline">
		{#each steps as s, i (s.k)}
			{@const state = step > i + 1 ? 'done' : step === i + 1 ? 'run' : 'todo'}
			<li class="flex items-center gap-2.5 transition-opacity duration-300 {state === 'todo' ? 'opacity-35' : ''}">
				<span class="flex size-4 items-center justify-center rounded-full {state === 'done' ? 'bg-ok-soft text-ok' : state === 'run' ? 'bg-accent-soft text-accent-text' : 'bg-surface-2 text-fg-3'}">
					{#if state === 'done'}<Icon name="check" size={10} stroke={3} />{:else if state === 'run'}<span class="size-1.5 animate-pulse rounded-full bg-current"></span>{:else}<span class="size-1 rounded-full bg-current"></span>{/if}
				</span>
				<span class="w-[104px] shrink-0 whitespace-nowrap text-fg">{s.k}</span>
				<span class="truncate text-fg-3">{s.d}</span>
			</li>
		{/each}
	</ol>
	<div class="mt-3 rounded-xl border border-line bg-surface-2 p-3 transition-opacity duration-300 {step > steps.length ? 'opacity-100' : 'opacity-40'}">
		<p class="mb-1 flex items-center gap-1.5 text-[10.5px] text-fg-3"><Icon name="shield" size={12} class="text-ok" /> grounded answer</p>
		<p class="min-h-[2.6em] font-sans text-[13px] text-fg">
			<span class={typed < answer.length && step > steps.length ? 'caret' : ''}>{answer.slice(0, typed)}</span>{#if typed >= answer.length}<span class="ml-1 rounded bg-accent-soft px-1 py-px font-mono text-[10.5px] font-semibold text-accent-text">c1</span> <span class="rounded bg-accent-soft px-1 py-px font-mono text-[10.5px] font-semibold text-accent-text">c2</span>{/if}
		</p>
	</div>
</div>
