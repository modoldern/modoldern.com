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

<section>
	<div class="mb-6 flex flex-wrap items-end justify-between gap-2 border-b-2 border-[var(--rule-strong)] pb-3">
		<div>
			<div class="font-mono-ui text-[10px] tracking-[0.2em] text-[var(--accent)] uppercase">
				Directory &bull; Classifieds
			</div>
			<h2 class="ka-text font-display mt-1 text-3xl font-black tracking-tight sm:text-4xl">
				{ui.contact}
			</h2>
		</div>
		<span class="font-mono-ui text-xs text-[var(--ink-muted)] uppercase">
			Direct Lines
		</span>
	</div>

	<div class="grid grid-cols-1 gap-4 @md:grid-cols-2">
		{#each items as item}
			<a
				href={resolveHref(item)}
				target={item.type === 'link' ? '_blank' : undefined}
				rel={item.type === 'link' ? 'noreferrer' : undefined}
				class="group flex flex-col justify-between border border-[var(--rule-strong)] bg-[var(--paper)] p-5 transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
			>
				<div class="flex items-center justify-between border-b border-[var(--rule)] pb-2">
					<span class="ka-text font-mono-ui text-[11px] font-semibold tracking-[0.16em] text-[var(--ink-muted)] uppercase group-hover:text-[var(--accent)]">
						{@html item.label}
					</span>
					<span class="font-mono-ui text-xs text-[var(--accent)]">&nearr;</span>
				</div>
				<div class="ka-text font-display mt-4 break-all text-xl font-bold sm:text-2xl">
					{@html item.display}
				</div>
			</a>
		{/each}
	</div>
</section>
