<script lang="ts">
	interface Props {
		interactive?: boolean;
		onMinimize: () => void;
	}

	let { interactive = true, onMinimize }: Props = $props();

	const year = new Date().getFullYear();
</script>

<footer class="mt-auto px-4 pb-4 pt-6 @sm:px-8 @sm:pb-6">
	<div class="border-t-2 border-b border-[var(--rule-strong)] py-[2px]"></div>
	<div class="font-mono-ui mt-2 flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-[0.14em] text-[var(--ink-muted)] uppercase @sm:text-xs">
		<span>&copy; {year} Modoldern &bull; Printed in Static JSON</span>
		{#if interactive}
			<button
				type="button"
				onclick={onMinimize}
				class="cursor-pointer font-semibold text-[var(--accent)] underline-offset-2 hover:underline"
			>
				Return to cover &circlearrowleft;
			</button>
		{:else}
			<span>Click to read</span>
		{/if}
	</div>
</footer>
