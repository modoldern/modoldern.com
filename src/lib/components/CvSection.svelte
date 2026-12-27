<script lang="ts">
	import type { ContactData, CvData, ProjectsData, SectionId, UiLabels } from '../types';

	interface Props {
		cv: CvData;
		projects: ProjectsData;
		contact: ContactData;
		ui: UiLabels;
		onNavigate: (section: SectionId) => void;
	}

	let { cv, projects, contact, ui, onNavigate }: Props = $props();

	const entries = $derived(Object.entries(cv));
	const leadPair = $derived(entries[0] ?? null);
	const secondaryEntries = $derived(entries.slice(1));
	const projectPreview = $derived(Object.values(projects).slice(0, 3));
	const contactPreview = $derived(Object.values(contact).slice(0, 2));
</script>

<article class="grid grid-cols-1 gap-6 @lg:grid-cols-12 @lg:gap-0">
	<div class="@lg:col-span-8 @lg:border-r @lg:border-[var(--rule)] @lg:pr-8">
		<div class="font-mono-ui mb-2 flex items-center gap-2 text-[10px] tracking-[0.2em] text-[var(--accent)] uppercase">
			<span class="inline-block h-1.5 w-1.5 bg-[var(--accent)]"></span>
			{ui.cv} &bull; Front Page
		</div>

		{#if leadPair}
			<h2 class="ka-text font-display text-3xl leading-[1.08] font-black tracking-tight @sm:text-5xl">
				{@html leadPair[1]}
			</h2>
			<p class="ka-text font-mono-ui mt-2 border-b border-[var(--rule)] pb-3 text-xs tracking-[0.12em] text-[var(--ink-muted)] uppercase">
				{@html leadPair[0]} &mdash; Rashad Kurbanov
			</p>
		{/if}

		<div class="mt-5 grid grid-cols-1 gap-5 @sm:grid-cols-12">
			<figure class="@sm:col-span-4">
				<img
					src="/images/profil.png"
					alt="Modoldern portrait"
					class="print-photo aspect-square w-full border border-[var(--rule-strong)] bg-[var(--paper-alt)] object-cover p-1"
				/>
				<figcaption class="font-mono-ui mt-1.5 text-[10px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
					Fig. 01 &mdash; Modoldern Archive
				</figcaption>
			</figure>

			<div class="@sm:col-span-8">
				<p class="drop-cap text-base leading-relaxed @sm:text-lg">
					Rashad Kurbanov (Modoldern) &mdash; web developer and educator focused on fast static interfaces, practical business systems, and clean maintainable code.
				</p>

				<dl class="mt-5 divide-y divide-[var(--rule)] border-y border-[var(--rule-strong)]">
					{#each secondaryEntries as [key, value]}
						<div class="grid grid-cols-12 gap-2 py-2.5 text-sm @sm:text-base">
							<dt class="ka-text font-mono-ui col-span-5 text-[11px] font-semibold tracking-[0.08em] text-[var(--ink-muted)] uppercase @sm:col-span-4 @sm:text-xs">
								{@html key}
							</dt>
							<dd class="ka-text col-span-7 font-medium @sm:col-span-8">
								{@html value}
							</dd>
						</div>
					{/each}
				</dl>
			</div>
		</div>
	</div>

	<aside class="flex flex-col gap-6 @lg:col-span-4 @lg:pl-8">
		<section class="border-b border-[var(--rule)] pb-5">
			<div class="mb-3 flex items-center justify-between border-b border-[var(--rule-strong)] pb-1">
				<h3 class="ka-text font-mono-ui text-[11px] font-semibold tracking-[0.16em] uppercase">
					{ui.projects}
				</h3>
				<button
					type="button"
					onclick={() => onNavigate('projects')}
					class="font-mono-ui cursor-pointer text-[10px] font-semibold tracking-[0.12em] text-[var(--accent)] uppercase hover:underline"
				>
					Open &rarr;
				</button>
			</div>
			<ul class="divide-y divide-[var(--rule)]">
				{#each projectPreview as item}
					<li class="py-2.5">
						<div class="ka-text text-sm font-semibold leading-snug">{@html item.label}</div>
						<a
							href={item.value}
							target="_blank"
							rel="noreferrer"
							class="ka-text font-mono-ui mt-0.5 inline-block text-xs text-[var(--accent)] underline decoration-[var(--accent-border)] underline-offset-2 hover:decoration-[var(--accent)]"
						>
							{@html item.display}
						</a>
					</li>
				{/each}
			</ul>
		</section>

		<section class="border border-[var(--rule-strong)] bg-[var(--paper-alt)] p-4">
			<div class="mb-2 flex items-center justify-between border-b border-[var(--rule)] pb-1">
				<h3 class="ka-text font-mono-ui text-[11px] font-semibold tracking-[0.16em] uppercase">
					{ui.contact}
				</h3>
				<button
					type="button"
					onclick={() => onNavigate('contact')}
					class="font-mono-ui cursor-pointer text-[10px] font-semibold tracking-[0.12em] text-[var(--accent)] uppercase hover:underline"
				>
					All &rarr;
				</button>
			</div>
			<div class="space-y-2">
				{#each contactPreview as item}
					<div class="text-sm">
						<span class="ka-text font-mono-ui block text-[10px] tracking-[0.12em] text-[var(--ink-muted)] uppercase">
							{@html item.label}
						</span>
						<span class="ka-text break-all font-medium">{@html item.display}</span>
					</div>
				{/each}
			</div>
			<button
				type="button"
				onclick={() => onNavigate('games')}
				class="ka-text font-mono-ui mt-4 w-full cursor-pointer border border-[var(--accent)] bg-[var(--accent-soft)] px-3 py-2 text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
			>
				{ui.games} &bull; Nokia Corner
			</button>
		</section>
	</aside>
</article>
