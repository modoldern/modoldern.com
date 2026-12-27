<script lang="ts">
	import type { ProjectsData, UiLabels } from '../types';

	interface Props {
		projects: ProjectsData;
		ui: UiLabels;
	}

	let { projects, ui }: Props = $props();

	const list = $derived(Object.values(projects));
</script>

<section>
	<div class="mb-6 flex flex-wrap items-end justify-between gap-2 border-b-2 border-[var(--rule-strong)] pb-3">
		<div>
			<div class="font-mono-ui text-[10px] tracking-[0.2em] text-[var(--accent)] uppercase">
				Archive &bull; Dispatch
			</div>
			<h2 class="ka-text font-display mt-1 text-3xl font-black tracking-tight sm:text-4xl">
				{ui.projects}
			</h2>
		</div>
		<span class="font-mono-ui text-xs text-[var(--ink-muted)] uppercase">
			{list.length} Entries
		</span>
	</div>

	<div class="grid grid-cols-1 gap-6 @md:grid-cols-2 @lg:grid-cols-3 @lg:gap-0 @lg:divide-x @lg:divide-[var(--rule)]">
		{#each list as item, index}
			<article class="flex flex-col justify-between border border-[var(--rule)] bg-[var(--paper)] p-5 @lg:border-0 @lg:px-6 @lg:first:pl-0 @lg:last:pr-0">
				<div>
					<div class="font-mono-ui mb-3 flex items-center justify-between border-b border-[var(--rule)] pb-1.5 text-[10px] tracking-[0.16em] text-[var(--ink-muted)] uppercase">
						<span>Report 0{index + 1}</span>
						<span>Web</span>
					</div>
					<h3 class="ka-text font-display text-2xl leading-tight font-bold">
						{@html item.label}
					</h3>
					<p class="ka-text font-mono-ui mt-3 text-xs text-[var(--ink-muted)]">
						{@html item.display}
					</p>
				</div>

				<div class="mt-6 border-t border-[var(--rule)] pt-4">
					<a
						href={item.value}
						target="_blank"
						rel="noreferrer"
						class="font-mono-ui inline-flex items-center gap-2 border border-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] text-[var(--accent)] uppercase transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
					>
						<span>Visit</span>
						<span aria-hidden="true">&nearr;</span>
					</a>
				</div>
			</article>
		{/each}
	</div>
</section>
