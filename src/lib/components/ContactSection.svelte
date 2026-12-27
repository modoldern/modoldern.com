<script lang="ts">
	import type { ContactData, ContactItem, UiLabels } from '../types';

	interface Props {
		contact: ContactData;
		ui: UiLabels;
	}

	let { contact, ui }: Props = $props();

	const items = $derived(Object.values(contact));

	function resolveHref(item: ContactItem): string {
		if (item.type === 'phone') return `tel:${item.value}`;
		if (item.type === 'email') return `mailto:${item.value}`;
		return item.value;
	}
</script>

<section class="mx-auto max-w-4xl">
	<div class="mb-2 border-b border-[var(--rule-strong)] pb-3">
		<h2 class="ka-text font-display text-3xl font-semibold tracking-tight @sm:text-4xl">
			{ui.contact}
		</h2>
	</div>

	<div class="divide-y divide-[var(--rule)] border-b border-[var(--rule-strong)]">
		{#each items as item}
			<a
				href={resolveHref(item)}
				target={item.type === 'link' ? '_blank' : undefined}
				rel={item.type === 'link' ? 'noreferrer' : undefined}
				class="group flex flex-col gap-1 py-5 transition-colors hover:text-[var(--accent)] @sm:flex-row @sm:items-baseline @sm:justify-between @sm:gap-6"
			>
				<span class="ka-text font-ui shrink-0 text-xs font-semibold tracking-[0.08em] text-[var(--ink-muted)] uppercase group-hover:text-[var(--accent)]">
					{@html item.label}
				</span>
				<span class="ka-text font-display break-all text-xl font-medium @sm:text-right @sm:text-2xl">
					{@html item.display}
					<span class="font-ui ml-1.5 text-sm text-[var(--accent)]" aria-hidden="true">&nearr;</span>
				</span>
			</a>
		{/each}
	</div>
</section>
