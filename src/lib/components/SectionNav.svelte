<script lang="ts">
	import type { SectionId, UiLabels } from '../types';

	interface Props {
		ui: UiLabels;
		active: SectionId;
		onSelect: (section: SectionId) => void;
	}

	let { ui, active, onSelect }: Props = $props();

	const items = $derived<Array<{ id: SectionId; label: string }>>([
		{ id: 'cv', label: ui.cv },
		{ id: 'projects', label: ui.projects },
		{ id: 'contact', label: ui.contact },
		{ id: 'faq', label: ui.faq },
		{ id: 'blog', label: ui.blog }
	]);
</script>

<nav class="px-4 @sm:px-8" aria-label="Sections">
	<div class="flex flex-wrap items-stretch justify-center border-b border-[var(--rule-strong)]">
		{#each items as item}
			<button
				type="button"
				onclick={() => onSelect(item.id)}
				aria-current={active === item.id ? 'page' : undefined}
				class="ka-text font-ui flex-1 cursor-pointer border-b-2 px-3 py-3 text-center text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors @sm:px-5 @sm:text-xs {active ===
				item.id
					? 'border-[var(--accent)] text-[var(--accent)]'
					: 'border-transparent text-[var(--ink)] hover:border-[var(--rule)] hover:text-[var(--accent)]'}"
			>
				{item.label}
			</button>
		{/each}
	</div>
</nav>
