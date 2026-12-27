<script lang="ts">
	import { formatPostDate, splitParagraphs } from '../blog';
	import type { BlogPost, LangCode, UiLabels } from '../types';

	interface Props {
		post: BlogPost;
		lang: LangCode;
		ui: UiLabels;
		onBack: () => void;
		onEdit: () => void;
		onDelete: () => void;
	}

	let { post, lang, ui, onBack, onEdit, onDelete }: Props = $props();

	let confirmingDelete = $state(false);
	const paragraphs = $derived(splitParagraphs(post.body));
</script>

<article class="pt-5">
	<div class="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule)] pb-3">
		<button
			type="button"
			onclick={onBack}
			class="ka-text font-ui cursor-pointer text-xs font-semibold tracking-[0.08em] text-[var(--accent)] uppercase underline-offset-4 hover:underline"
		>
			&larr; {ui.back}
		</button>

		<div class="flex items-center gap-3">
			<button
				type="button"
				onclick={onEdit}
				class="ka-text font-ui cursor-pointer text-xs font-semibold tracking-[0.06em] text-[var(--ink-muted)] uppercase hover:text-[var(--ink)]"
			>
				{ui.edit}
			</button>

			{#if confirmingDelete}
				<span class="font-ui text-xs text-[var(--danger)]">{ui.confirmDelete}</span>
				<button
					type="button"
					onclick={onDelete}
					class="ka-text font-ui cursor-pointer border border-[var(--danger)] px-2 py-0.5 text-xs font-semibold text-[var(--danger)] uppercase"
				>
					{ui.delete}
				</button>
				<button
					type="button"
					onclick={() => (confirmingDelete = false)}
					class="ka-text font-ui cursor-pointer text-xs text-[var(--ink-muted)] uppercase"
				>
					{ui.cancel}
				</button>
			{:else}
				<button
					type="button"
					onclick={() => (confirmingDelete = true)}
					class="ka-text font-ui cursor-pointer text-xs font-semibold tracking-[0.06em] text-[var(--danger)] uppercase hover:underline"
				>
					{ui.delete}
				</button>
			{/if}
		</div>
	</div>

	<time datetime={post.date} class="font-ui block text-xs font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
		{formatPostDate(post.date, lang)}
	</time>

	<h3 class="font-display mt-2 text-3xl leading-[1.12] font-bold tracking-tight text-[var(--ink)] @sm:text-5xl">
		{post.title}
	</h3>

	{#if post.image}
		<figure class="my-6">
			<img
				src={post.image}
				alt={post.title}
				class="max-h-[480px] w-full border border-[var(--rule)] object-cover"
			/>
		</figure>
	{/if}

	<div class="font-body mt-6 max-w-2xl space-y-4 text-lg leading-[1.72] text-[var(--ink)]">
		{#each paragraphs as paragraph, idx}
			<p class="whitespace-pre-line {idx === 0 ? 'drop-cap' : ''}">{paragraph}</p>
		{/each}
	</div>
</article>
