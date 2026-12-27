<script lang="ts">
	import type { UiLabels } from '../types';

	interface Props {
		ui: UiLabels;
		interactive?: boolean;
		onMinimize: () => void;
	}

	let { ui, interactive = true, onMinimize }: Props = $props();

	const year = new Date().getFullYear();
</script>

<footer class="mt-auto px-4 pt-6 pb-5 @sm:px-8 @sm:pb-7">
	<div class="border-t-2 border-b border-[var(--rule-strong)] py-[2px]"></div>
	<div class="font-ui mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--ink-muted)] @sm:text-xs">
		<span>&copy; {year} Modoldern</span>
		{#if interactive}
			<button
				type="button"
				onclick={onMinimize}
				class="ka-text cursor-pointer font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
			>
				{ui.cover} &circlearrowleft;
			</button>
		{/if}
	</div>
</footer>
