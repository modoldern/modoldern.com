<script lang="ts">
	import type { ProjectsData, UiLabels } from '../types';

	interface Props {
		projects: ProjectsData;
		ui: UiLabels;
	}

	let { projects, ui }: Props = $props();

	const list = $derived(Object.values(projects));
</script>

<section class="mx-auto max-w-4xl">
	<div class="mb-2 border-b border-[var(--rule-strong)] pb-3">
		<h2 class="ka-text font-display text-3xl font-semibold tracking-tight @sm:text-4xl">
			{ui.projects}
		</h2>
	</div>

	<ul class="divide-y divide-[var(--rule)] border-b border-[var(--rule-strong)]">
		{#each list as item}
			<li class="flex flex-col gap-3 py-5 @sm:flex-row @sm:items-baseline @sm:justify-between">
				<div class="min-w-0">
					<h3 class="ka-text font-display text-2xl leading-snug font-semibold text-[var(--ink)]">
						{@html item.label}
					</h3>
					<p class="ka-text font-ui mt-1 text-sm text-[var(--ink-muted)]">
						{@html item.display}
					</p>
				</div>

				<a
					href={item.value}
					target="_blank"
					rel="noreferrer"
					class="ka-text font-ui inline-flex shrink-0 items-center gap-1.5 self-start text-xs font-semibold tracking-[0.08em] text-[var(--accent)] uppercase underline-offset-4 hover:underline @sm:self-auto"
				>
					<span>{ui.visit}</span>
					<span aria-hidden="true">&nearr;</span>
				</a>
			</li>
		{/each}
	</ul>
</section>
