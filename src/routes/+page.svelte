<script lang="ts">
	import CountUp from '#lib/components/CountUp.svelte';
	import HeroScene from '#lib/components/HeroScene.svelte';
	import Icon, { type IconName } from '#lib/components/Icon.svelte';
	import RagTrace from '#lib/components/RagTrace.svelte';
	import { education, experience, keywords, metrics, principles, profile, projects, sideProject, skills } from '#lib/content.ts';
	import { reveal } from '#lib/reveal.ts';
	import { tilt } from '#lib/tilt.ts';

	let copied = $state(false);
	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(profile.email);
			copied = true;
			setTimeout(() => (copied = false), 1800);
		} catch {
			location.href = `mailto:${profile.email}`;
		}
	}
</script>

{#snippet flow(items: string[])}
	<ol class="flex flex-wrap items-center gap-x-1.5 gap-y-2" aria-label="Pipeline">
		{#each items as s, i (s)}
			<li class="flex items-center gap-1.5">
				<span class="rounded-lg border border-line bg-surface-2 px-2 py-1 font-mono text-[11px] text-fg-2">{s}</span>
				{#if i < items.length - 1}<Icon name="chevronRight" size={12} class="text-fg-3" />{/if}
			</li>
		{/each}
	</ol>
{/snippet}

{#snippet heading(kicker: string, title: string, sub?: string)}
	<div class="mb-10 max-w-2xl sm:mb-14" data-reveal>
		<p class="kicker">{kicker}</p>
		<h2 class="mt-3 text-3xl font-semibold text-balance sm:text-[42px] sm:leading-[1.1]">{title}</h2>
		{#if sub}<p class="mt-4 text-[17px] leading-relaxed text-pretty text-fg-2">{sub}</p>{/if}
	</div>
{/snippet}

<div use:reveal>
	<!-- ================================================================ HERO -->
	<section id="top" class="relative overflow-hidden">
		<div class="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_60%_at_50%_40%,#000,transparent)]" aria-hidden="true"></div>
		<div class="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-12 px-5 pt-28 pb-16 lg:grid-cols-[1.08fr_1fr] lg:gap-8 lg:pt-24">
			<div class="relative z-10 animate-rise">
				<p class="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3 py-1.5 text-[13px] text-fg-2 shadow-sm">
					<span class="relative flex size-2"><span class="ping absolute inset-0 rounded-full bg-ok"></span><span class="relative size-2 rounded-full bg-ok"></span></span>
					Open to AI Engineer roles<span class="hidden sm:inline"> · Mumbai · relocation / remote</span>
				</p>
				<p class="mt-7 text-lg font-medium text-fg-2">Hi, I'm</p>
				<h1 class="mt-1 pb-1 text-[50px] leading-[1] font-bold tracking-[-0.045em] whitespace-nowrap sm:text-7xl lg:text-[92px]">
					<span class="text-gradient">{profile.name}</span>
				</h1>
				<p class="mt-5 text-[26px] leading-[1.15] font-semibold tracking-[-0.03em] text-balance sm:text-4xl lg:text-[40px]">
					AI Engineer building LLM systems that <span class="text-accent">cite every claim.</span>
				</p>
				<p class="mt-6 max-w-xl text-[17px] leading-relaxed text-pretty text-fg-2 sm:text-lg">
					Agentic RAG, multi-agent orchestration and document intelligence in production at
					<a href="https://irisregtech.com" target="_blank" rel="noopener" class="font-medium text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent">IRIS RegTech</a>.
					I own the whole loop: retrieval, grounding, evaluation, latency and deployment.
				</p>
				<div class="mt-9 flex flex-wrap items-center gap-3">
					<a href="#projects" class="btn-primary !px-5 !py-3 !text-[15px]">See my work <Icon name="arrowRight" size={16} /></a>
					<a href="mailto:{profile.email}" class="btn-secondary !px-5 !py-3 !text-[15px]"><Icon name="mail" size={16} /> Email me</a>
					<div class="flex items-center gap-1 pl-1">
						<a class="btn-ghost !p-2.5" href={profile.github} target="_blank" rel="noopener" aria-label="GitHub profile"><Icon name="github" size={19} /></a>
						<a class="btn-ghost !p-2.5" href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn profile"><Icon name="linkedin" size={19} /></a>
					</div>
				</div>
				<dl class="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
					<div><dt class="text-fg-3">Now</dt><dd class="font-medium">AI-ML Engineer · IRIS RegTech</dd></div>
					<div><dt class="text-fg-3">Before</dt><dd class="font-medium">Gen-AI Intern · BCG X</dd></div>
					<div><dt class="text-fg-3">Based in</dt><dd class="font-medium">{profile.location}</dd></div>
				</dl>
			</div>

			<div class="relative mx-auto h-[480px] w-full max-w-[560px] sm:h-[560px] lg:h-[620px] lg:max-w-none">
				<div class="absolute inset-0 lg:-inset-x-10 lg:-inset-y-16">
					<HeroScene />
				</div>
				<div class="glass absolute top-6 right-0 animate-float rounded-xl px-3 py-2 text-xs shadow-lg sm:top-10">
					<span class="text-fg-3">recall</span> <span class="font-mono font-semibold text-ok">1.000</span>
					<span class="mx-1 text-fg-3">·</span>
					<span class="text-fg-3">nDCG</span> <span class="font-mono font-semibold text-accent-text">0.938</span>
				</div>
				<div class="absolute bottom-0 left-0 w-full sm:w-[430px]" use:tilt={4}>
					<RagTrace />
				</div>
				<div class="glass absolute top-28 left-0 hidden animate-float rounded-xl px-3 py-2 text-xs shadow-lg [animation-delay:-3s] sm:block">
					<span class="font-mono font-semibold text-accent-text">28.09 s → 3.70 s</span> <span class="text-fg-3">synthesis</span>
				</div>
			</div>
		</div>
	</section>

	<!-- ============================================================= METRICS -->
	<section aria-labelledby="impact" class="relative mx-auto max-w-6xl px-5">
		<h2 id="impact" class="sr-only">Production impact</h2>
		<div class="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
			{#each metrics as m, i (m.label)}
				<div class="card spot edge p-5 sm:p-6" data-reveal style="--d:{i * 80}ms" use:tilt={5}>
					<p class="text-[34px] leading-none font-semibold tracking-tight sm:text-[44px]">
						<span class="text-gradient"><CountUp value={m.value} decimals={m.decimals} prefix={m.prefix} suffix={m.suffix} /></span>
					</p>
					<p class="mt-3 text-sm font-medium text-fg">{m.label}</p>
					<p class="mt-1.5 text-xs leading-relaxed text-fg-3">{m.detail}</p>
				</div>
			{/each}
		</div>
		<p class="mt-4 text-center text-xs text-fg-3" data-reveal>Measured in production on the IRIS RAG chatbot. Eval numbers for the open-source projects are below, each from a re-runnable eval.</p>
	</section>

	<!-- ============================================================ KEYWORDS -->
	<div class="marquee mt-16 overflow-hidden py-2 sm:mt-20" aria-label="Core skills">
		<ul class="marquee-track flex w-max gap-3">
			{#each [...keywords, ...keywords] as k, i (i)}
				<li class="chip !px-3.5 !py-1.5 !text-[13px] whitespace-nowrap" aria-hidden={i >= keywords.length ? 'true' : undefined}>
					<span class="size-1 rounded-full bg-accent"></span>{k}
				</li>
			{/each}
		</ul>
	</div>

	<!-- ============================================================ PROJECTS -->
	<section id="projects" class="mx-auto max-w-6xl px-5 pt-28 sm:pt-36">
		{@render heading(
			'Featured projects · live',
			'Agentic systems you can run right now.',
			'Open source, deployed, and evaluated. Every number below comes from a committed eval you can re-run.'
		)}

		<div class="space-y-10 sm:space-y-16">
			{#each projects as p, i (p.slug)}
				<article class="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-14" data-reveal>
					<a
						href={p.live}
						target="_blank"
						rel="noopener"
						class="group relative block lg:sticky lg:top-28 {i % 2 ? 'lg:order-2' : ''}"
						aria-label="Open the {p.name} live demo"
					>
						<div class="absolute -inset-6 rounded-[32px] bg-accent-gradient opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-35" aria-hidden="true"></div>
						<div class="spot relative overflow-hidden rounded-2xl border border-line-strong bg-surface-solid shadow-lg" use:tilt={5}>
							<div class="flex items-center gap-1.5 border-b border-line px-3.5 py-2.5">
								<span class="size-2.5 rounded-full bg-fg-3/30"></span><span class="size-2.5 rounded-full bg-fg-3/30"></span><span class="size-2.5 rounded-full bg-fg-3/30"></span>
								<span class="ml-3 truncate rounded-md bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] text-fg-3">{p.live.replace('https://', '')}</span>
							</div>
							<img
								src="/img/{p.image}.webp"
								srcset="/img/{p.image}-sm.webp 600w, /img/{p.image}.webp 1200w"
								sizes="(min-width: 1024px) 560px, 92vw"
								width="1200"
								height="750"
								loading="lazy"
								decoding="async"
								alt={p.alt}
								class="block aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
							/>
						</div>
					</a>

					<div>
						<p class="kicker">{p.kicker}</p>
						<h3 class="mt-3 text-[28px] font-semibold sm:text-4xl">{p.name}</h3>
						<p class="mt-3 text-lg leading-snug font-medium text-pretty text-fg">{p.title}</p>
						<p class="mt-3 leading-relaxed text-pretty text-fg-2">{p.blurb}</p>
						<div class="mt-5">{@render flow(p.pipeline)}</div>
						<dl class="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
							{#each p.stats as s (s.k)}
								<div class="flex flex-col-reverse rounded-xl border border-line bg-surface-2 px-3 py-2.5">
									<dt class="text-[11px] text-fg-3">{s.k}</dt>
									<dd class="font-mono text-lg font-semibold text-fg">{s.v}</dd>
								</div>
							{/each}
						</dl>
						<ul class="mt-5 space-y-2 text-[15px] text-fg-2">
							{#each p.points as pt (pt)}
								<li class="flex gap-2.5"><Icon name="check" size={16} class="mt-1 text-ok" stroke={2.25} /><span>{pt}</span></li>
							{/each}
						</ul>
						<div class="mt-5 flex flex-wrap gap-1.5">
							{#each p.stack as s (s)}<span class="chip">{s}</span>{/each}
						</div>
						<div class="mt-7 flex flex-wrap gap-3">
							<a href={p.live} target="_blank" rel="noopener" class="btn-primary"><Icon name="play" size={14} /> Live demo</a>
							<a href={p.code} target="_blank" rel="noopener" class="btn-secondary"><Icon name="github" size={15} /> Source & evals</a>
						</div>
					</div>
				</article>
			{/each}
		</div>

		<div class="mt-14 grid gap-4 md:grid-cols-[1.6fr_1fr]">
			<a href={sideProject.code} target="_blank" rel="noopener" class="card spot group p-6 transition-colors hover:border-line-strong" data-reveal use:tilt={3}>
				<div class="flex items-start justify-between gap-4">
					<div>
						<p class="kicker">Vision-LLM agent</p>
						<h3 class="mt-2 text-xl font-semibold">{sideProject.name}</h3>
					</div>
					<Icon name="arrowUpRight" size={20} class="text-fg-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
				</div>
				<p class="mt-3 text-[15px] leading-relaxed text-fg-2">{sideProject.blurb}</p>
				<div class="mt-4 flex flex-wrap gap-1.5">{#each sideProject.stack as s (s)}<span class="chip">{s}</span>{/each}</div>
			</a>
			<a href={profile.github} target="_blank" rel="noopener" class="card spot group flex flex-col justify-between p-6 transition-colors hover:border-line-strong" data-reveal style="--d:80ms" use:tilt={3}>
				<Icon name="github" size={28} class="text-fg-2" />
				<div class="mt-6">
					<p class="text-xl font-semibold">More on GitHub</p>
					<p class="mt-1 flex items-center gap-1.5 text-sm text-fg-3">github.com/Ayush-191203 <Icon name="arrowRight" size={14} class="transition-transform group-hover:translate-x-1" /></p>
				</div>
			</a>
		</div>
	</section>

	<!-- ========================================================== EXPERIENCE -->
	<section id="experience" class="mx-auto max-w-6xl px-5 pt-28 sm:pt-36">
		{@render heading(
			'Experience',
			'Shipping LLM systems in production.',
			'Client work is confidential, so these are high-level case studies: what I built and what it achieved, with no code or data.'
		)}

		<ol class="relative space-y-14 border-l border-line pl-6 sm:pl-10">
			{#each experience as r (r.company)}
				<li class="relative" data-reveal>
					<span class="absolute top-1.5 -left-[31px] flex size-3.5 items-center justify-center rounded-full bg-accent-gradient ring-4 ring-bg sm:-left-[47px]" aria-hidden="true"></span>
					<div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
						<h3 class="text-2xl font-semibold">{r.role} <span class="text-fg-3">·</span> <span class="text-gradient">{r.company}</span></h3>
						<p class="font-mono text-sm text-fg-3">{r.period} · {r.place}</p>
					</div>
					{#if r.note}
						<p class="mt-2 inline-flex items-center gap-1.5 text-[13px] text-fg-3"><Icon name="lock" size={13} /> {r.note}</p>
					{/if}

					<div class="mt-6 grid gap-4 {r.work.length > 1 ? 'lg:grid-cols-2' : ''}">
						{#each r.work as w, j (w.title)}
							<article class="card spot p-5 sm:p-6 {j === 0 && r.work.length > 1 ? 'lg:col-span-2' : ''}" data-reveal style="--d:{j * 80}ms">
								<div class="flex flex-wrap items-center justify-between gap-2">
									<h4 class="text-lg font-semibold">{w.title}</h4>
									<span class="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent-text">{w.tag}</span>
								</div>
								<p class="mt-2.5 leading-relaxed text-pretty text-fg-2">{w.summary}</p>
								{#if w.flow}
									<div class="mt-4">{@render flow(w.flow)}</div>
								{/if}
								<div class="mt-4 {w.metrics ? 'grid gap-5 lg:grid-cols-[1fr_auto]' : ''}">
									<ul class="space-y-2 text-[15px] text-fg-2">
										{#each w.points as pt (pt)}
											<li class="flex gap-2.5"><span class="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent"></span><span>{pt}</span></li>
										{/each}
									</ul>
									{#if w.metrics}
										<dl class="grid h-fit grid-cols-2 gap-2.5 lg:w-[260px]">
											{#each w.metrics as m (m.k)}
												<div class="flex flex-col-reverse rounded-xl border border-line bg-surface-2 px-3 py-2.5">
													<dt class="text-[11px] text-fg-3">{m.k}</dt>
													<dd class="font-mono text-lg font-semibold text-fg">{m.v}</dd>
												</div>
											{/each}
										</dl>
									{/if}
								</div>
								<div class="mt-4 flex flex-wrap gap-1.5">{#each w.stack as s (s)}<span class="chip">{s}</span>{/each}</div>
							</article>
						{/each}
					</div>
				</li>
			{/each}
		</ol>
	</section>

	<!-- ============================================================ APPROACH -->
	<section id="approach" class="mx-auto max-w-6xl px-5 pt-28 sm:pt-36">
		{@render heading('How I build', 'Reliable beats impressive.', 'Four rules behind every system above.')}
		<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{#each principles as pr, i (pr.title)}
				<div class="card spot edge p-6" data-reveal style="--d:{i * 80}ms" use:tilt={5}>
					<span class="flex size-11 items-center justify-center rounded-xl bg-accent-gradient text-on-accent shadow-glow">
						<Icon name={pr.icon as IconName} size={20} />
					</span>
					<h3 class="mt-5 text-lg font-semibold">{pr.title}</h3>
					<p class="mt-2 text-[15px] leading-relaxed text-fg-2">{pr.body}</p>
				</div>
			{/each}
		</div>
	</section>

	<!-- ============================================================== SKILLS -->
	<section id="skills" class="mx-auto max-w-6xl px-5 pt-28 sm:pt-36">
		{@render heading('Toolbox', 'Skills & technologies.', 'What I use in production and in the projects above.')}
		<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each skills as g, i (g.group)}
				<div class="card spot p-6" data-reveal style="--d:{(i % 3) * 80}ms">
					<div class="flex items-center gap-3">
						<span class="flex size-9 items-center justify-center rounded-lg bg-accent-soft text-accent-text"><Icon name={g.icon as IconName} size={18} /></span>
						<h3 class="font-semibold">{g.group}</h3>
					</div>
					<ul class="mt-4 flex flex-wrap gap-1.5">
						{#each g.items as s (s)}<li class="chip">{s}</li>{/each}
					</ul>
				</div>
			{/each}
		</div>

		<div class="card mt-4 grid gap-6 p-6 md:grid-cols-[auto_1fr] md:items-center" data-reveal>
			<span class="flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent-text"><Icon name="graduation" size={22} /></span>
			<div>
				<h3 class="font-semibold">{education.degree}</h3>
				<p class="mt-0.5 text-sm text-fg-2">{education.school} · {education.period} · <span class="font-medium text-fg">{education.grade}</span></p>
				<ul class="mt-3 flex flex-wrap gap-1.5">{#each education.certs as c (c)}<li class="chip">{c}</li>{/each}</ul>
			</div>
		</div>
	</section>

	<!-- ============================================================= CONTACT -->
	<section id="contact" class="mx-auto max-w-6xl px-5 py-28 sm:py-36">
		<div class="card edge relative overflow-hidden rounded-[28px] px-6 py-14 text-center sm:px-12 sm:py-20" data-reveal>
			<div class="orb pointer-events-none absolute -top-40 left-1/2 size-[520px] -translate-x-1/2 rounded-full opacity-40 blur-3xl" aria-hidden="true"></div>
			<div class="relative">
				<p class="kicker justify-center">Contact</p>
				<h2 class="mx-auto mt-4 max-w-2xl text-4xl font-semibold text-balance sm:text-5xl">Hiring an AI Engineer? <span class="text-gradient">Let's talk.</span></h2>
				<p class="mx-auto mt-5 max-w-xl text-lg text-pretty text-fg-2">
					I'm looking for teams shipping agentic RAG and LLM products where reliability matters. {profile.location} · {profile.availability}.
				</p>
				<div class="mt-9 flex flex-wrap items-center justify-center gap-3">
					<a href="mailto:{profile.email}" class="btn-primary !px-5 !py-3 !text-[15px]"><Icon name="mail" size={16} /> {profile.email}</a>
					<button class="btn-secondary !py-3" onclick={copyEmail} aria-live="polite">
						<Icon name={copied ? 'check' : 'copy'} size={15} />
						{copied ? 'Copied' : 'Copy email'}
					</button>
				</div>
				<div class="mt-5 flex items-center justify-center gap-3 text-sm">
					<a href={profile.linkedin} target="_blank" rel="noopener" class="btn-ghost"><Icon name="linkedin" size={16} /> LinkedIn</a>
					<a href={profile.github} target="_blank" rel="noopener" class="btn-ghost"><Icon name="github" size={16} /> GitHub</a>
				</div>
			</div>
		</div>
	</section>
</div>
