<script lang="ts">
	import type { FaqItem, UiLabels } from '../types';

	interface Props {
		faq: FaqItem[];
		ui: UiLabels;
	}

	let { faq, ui }: Props = $props();

	let openIndex = $state<number | null>(0);

	function toggle(index: number): void {
		openIndex = openIndex === index ? null : index;
	}
</script>

<section class="mx-auto max-w-4xl">
	<div class="mb-2 border-b border-[var(--rule-strong)] pb-3">
		<h2 class="ka-text font-display text-3xl font-semibold tracking-tight @sm:text-4xl">
			{ui.faq}
		</h2>
	</div>

	<div class="divide-y divide-[var(--rule)] border-b border-[var(--rule-strong)]">
		{#each faq as item, index}
			<div>
				<button
					type="button"
					onclick={() => toggle(index)}
					aria-expanded={openIndex === index}
					class="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[var(--accent)]"
				>
					<span class="flex items-baseline gap-3">
						<span class="font-ui text-xs font-semibold text-[var(--ink-muted)]">
							{index + 1}.
						</span>
						<span class="ka-text font-display text-xl font-semibold @sm:text-2xl">
							{@html item.sual}
						</span>
					</span>
					<span class="font-ui shrink-0 text-xl font-light text-[var(--accent)]">
						{openIndex === index ? '−' : '+'}
					</span>
				</button>

				{#if openIndex === index}
					<div class="pb-5 pl-6 @sm:pl-7">
						<p class="ka-text font-body max-w-2xl text-base leading-relaxed text-[var(--ink)] @sm:text-lg">
							{@html item.cavab}
						</p>
					</div>
				{/if}
			</div>
		{/each}
	</div>
</section>
