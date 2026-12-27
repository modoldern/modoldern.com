<script lang="ts">
	import type { CvData } from '../types';

	interface Props {
		cv: CvData;
	}

	let { cv }: Props = $props();

	const entries = $derived(Object.entries(cv));
	const leadPair = $derived(entries[0] ?? null);
	const details = $derived(entries.slice(1));
</script>

<article class="mx-auto max-w-4xl">
	{#if leadPair}
		<div class="border-b border-[var(--rule-strong)] pb-4">
			<h2 class="ka-text font-display text-3xl leading-[1.12] font-semibold tracking-tight @sm:text-5xl">
				{@html leadPair[1]}
			</h2>
		</div>
	{/if}

	<div class="mt-6 grid grid-cols-1 items-start gap-7 @sm:grid-cols-12 @sm:gap-8">
		<div class="@sm:col-span-4">
			<img
				src="/images/profil.png"
				alt="Rashad Kurbanov"
				class="print-photo aspect-square w-full border border-[var(--rule-strong)] object-cover"
			/>
		</div>

		<div class="@sm:col-span-8">
			<dl class="divide-y divide-[var(--rule)] border-y border-[var(--rule-strong)]">
				{#each details as [key, value]}
					<div class="grid grid-cols-12 gap-3 py-3 text-base @sm:text-[17px]">
						<dt class="ka-text font-ui col-span-5 text-xs font-semibold tracking-[0.06em] text-[var(--ink-muted)] uppercase @sm:col-span-4">
							{@html key}
						</dt>
						<dd class="ka-text font-body col-span-7 text-[var(--ink)] @sm:col-span-8">
							{@html value}
						</dd>
					</div>
				{/each}
			</dl>
		</div>
	</div>
</article>
