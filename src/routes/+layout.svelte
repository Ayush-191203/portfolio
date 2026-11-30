<script lang="ts">
	import './layout.css';
	import { onMount } from 'svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { profile, SITE_URL } from '#lib/content.ts';
	import { theme } from '#lib/theme.svelte.ts';

	let { children } = $props();
	let menu = $state(false);
	let scrolled = $state(false);
	let active = $state('');

	const links = [
		{ id: 'projects', label: 'Projects' },
		{ id: 'experience', label: 'Experience' },
		{ id: 'approach', label: 'Approach' },
		{ id: 'skills', label: 'Skills' },
		{ id: 'contact', label: 'Contact' }
	];

	onMount(() => {
		theme.init();
		const onScroll = () => (scrolled = window.scrollY > 12);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		const io = new IntersectionObserver(
			(es) => {
				for (const e of es) if (e.isIntersecting) active = e.target.id;
			},
			{ rootMargin: '-45% 0px -50% 0px' }
		);
		links.forEach((l) => {
			const el = document.getElementById(l.id);
			if (el) io.observe(el);
		});
		return () => {
			window.removeEventListener('scroll', onScroll);
			io.disconnect();
		};
	});

	const title = `${profile.name} — ${profile.role} · Agentic RAG, LLM Systems & Document Intelligence`;
	const description =
		'AI Engineer building production agentic RAG and LLM systems: LangGraph multi-agent orchestration, hybrid retrieval (vector + BM25 + RRF), reranking, evaluation, hallucination mitigation and cited answers. 7.6× faster synthesis, −43% LLM context. Mumbai · open to relocation / remote.';
	const jsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: profile.name,
		jobTitle: profile.role,
		url: SITE_URL,
		email: `mailto:${profile.email}`,
		address: { '@type': 'PostalAddress', addressLocality: 'Mumbai', addressCountry: 'IN' },
		worksFor: { '@type': 'Organization', name: 'IRIS RegTech Solutions' },
		alumniOf: { '@type': 'CollegeOrUniversity', name: 'Bharati Vidyapeeth Deemed University' },
		sameAs: [profile.linkedin, profile.github],
		knowsAbout: ['Agentic RAG', 'LangGraph', 'Large Language Models', 'Retrieval-Augmented Generation', 'Hybrid search', 'LLM evaluation', 'Document intelligence', 'FastAPI', 'Python']
	});
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="author" content={profile.name} />
	<link rel="canonical" href="{SITE_URL}/" />
	<meta property="og:type" content="profile" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content="{SITE_URL}/" />
	<meta property="og:image" content="{SITE_URL}/og.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content="{SITE_URL}/og.png" />
	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (menu = false)} />

<a href="#main" class="sr-only z-[60] rounded-md bg-accent px-3 py-2 text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>

{#snippet themeToggle()}
	<button
		class="inline-flex size-9 items-center justify-center rounded-full border border-line bg-surface-2 text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
		onclick={() => theme.toggle()}
		aria-label="Switch to {theme.value === 'dark' ? 'light' : 'dark'} theme"
	>
		<Icon name={theme.value === 'dark' ? 'sun' : 'moon'} size={16} />
	</button>
{/snippet}

<header class="no-print fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
	<nav
		class="mx-auto flex max-w-6xl items-center gap-2 rounded-2xl border px-3 py-2 transition-all duration-300 sm:px-4 {scrolled || menu
			? 'border-line bg-bg/80 shadow-md blur-backdrop'
			: 'border-transparent'}"
		aria-label="Main"
	>
		<a href="#top" class="mr-auto flex items-center gap-2.5 font-semibold tracking-tight" aria-label="{profile.name}, home">
			<img src="/favicon.svg" alt="" width="30" height="30" class="rounded-lg" />
			<span class="hidden sm:inline">{profile.name}</span>
		</a>
		<ul class="hidden items-center gap-0.5 md:flex">
			{#each links as l (l.id)}
				<li>
					<a
						href="#{l.id}"
						class="rounded-lg px-3 py-1.5 text-sm transition-colors hover:text-fg {active === l.id ? 'bg-surface-2 text-fg' : 'text-fg-2'}"
						aria-current={active === l.id ? 'true' : undefined}>{l.label}</a
					>
				</li>
			{/each}
		</ul>
		{@render themeToggle()}
		<a href="mailto:{profile.email}" class="btn-primary hidden !py-2 sm:inline-flex"><Icon name="mail" size={15} /> Hire me</a>
		<button class="btn-ghost !px-2 md:hidden" onclick={() => (menu = !menu)} aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? 'Close menu' : 'Open menu'}>
			<Icon name={menu ? 'x' : 'menu'} size={20} />
		</button>
	</nav>
	{#if menu}
		<div id="mobile-menu" class="mx-auto mt-2 max-w-6xl animate-rise rounded-2xl border border-line bg-surface-solid p-2 shadow-lg md:hidden">
			{#each links as l (l.id)}
				<a href="#{l.id}" onclick={() => (menu = false)} class="block rounded-xl px-4 py-3 text-[15px] text-fg-2 hover:bg-surface-2 hover:text-fg">{l.label}</a>
			{/each}
			<a href="mailto:{profile.email}" class="btn-primary mt-1 w-full !py-3"><Icon name="mail" size={15} /> Hire me</a>
		</div>
	{/if}
</header>

<main id="main" class="overflow-x-clip">
	{@render children()}
</main>

<footer class="border-t border-line">
	<div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-fg-3 sm:flex-row">
		<p>© {new Date().getFullYear()} {profile.name} · Built with SvelteKit, Tailwind & Three.js</p>
		<div class="flex items-center gap-1">
			<a class="btn-ghost !p-2" href={profile.github} target="_blank" rel="noopener" aria-label="GitHub"><Icon name="github" size={18} /></a>
			<a class="btn-ghost !p-2" href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><Icon name="linkedin" size={18} /></a>
			<a class="btn-ghost !p-2" href="mailto:{profile.email}" aria-label="Email"><Icon name="mail" size={18} /></a>
		</div>
	</div>
</footer>
