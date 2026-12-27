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

<section>
	<div class="mb-6 flex flex-wrap items-end justify-between gap-2 border-b-2 border-[var(--rule-strong)] pb-3">
		<div>
			<div class="font-mono-ui text-[10px] tracking-[0.2em] text-[var(--accent)] uppercase">
				Readers&apos; Desk &bull; Q&amp;A
			</div>
			<h2 class="ka-text font-display mt-1 text-3xl font-black tracking-tight sm:text-4xl">
				{ui.faq}
			</h2>
		</div>
		<span class="font-mono-ui text-xs text-[var(--ink-muted)] uppercase">
			{faq.length} Questions
		</span>
	</div>

	<div class="divide-y divide-[var(--rule-strong)] border-y border-[var(--rule-strong)]">
		{#each faq as item, index}
			<div>
				<button
					type="button"
					onclick={() => toggle(index)}
					aria-expanded={openIndex === index}
					class="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors hover:bg-[var(--paper-alt)]"
				>
					<span class="flex items-baseline gap-3 px-2">
						<span class="font-mono-ui text-xs font-semibold text-[var(--accent)]">
							Q{index + 1}.
						</span>
						<span class="ka-text font-display text-lg font-bold sm:text-xl">
							{@html item.sual}
						</span>
					</span>
					<span
						class="font-mono-ui mr-2 inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[var(--accent)] bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent)]"
					>
						{openIndex === index ? '−' : '+'}
					</span>
				</button>

				{#if openIndex === index}
					<div class="border-t border-[var(--rule)] bg-[var(--paper-alt)] px-4 py-4 sm:px-10">
						<p class="ka-text text-base leading-relaxed sm:text-lg">
							{@html item.cavab}
						</p>
					</div>
				{/if}
			</div>
		{/each}
	</div>
</section>
