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
		{ id: 'games', label: ui.games }
	]);
</script>

<nav class="px-4 @sm:px-8" aria-label="Sections">
	<div class="flex flex-wrap items-stretch justify-center divide-x divide-[var(--rule)] border-b-2 border-[var(--rule-strong)]">
		{#each items as item}
			<button
				type="button"
				onclick={() => onSelect(item.id)}
				aria-current={active === item.id ? 'page' : undefined}
				class="ka-text font-mono-ui flex-1 cursor-pointer px-3 py-2.5 text-center text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors @sm:px-5 @sm:text-xs {active ===
				item.id
					? 'border-b-2 border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
					: 'text-[var(--ink)] hover:bg-[var(--paper-alt)] hover:text-[var(--accent)]'}"
			>
				{item.label}
			</button>
		{/each}
	</div>
</nav>
