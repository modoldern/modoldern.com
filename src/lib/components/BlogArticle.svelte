<script lang="ts">
	import { formatPostDate, splitParagraphs } from '../blog';
	import type { BlogPost, LangCode, UiLabels } from '../types';

	interface Props {
		post: BlogPost;
		lang: LangCode;
		ui: UiLabels;
		onBack: () => void;
	}

	let { post, lang, ui, onBack }: Props = $props();

	const paragraphs = $derived(splitParagraphs(post.body));
</script>

<article class="pt-5">
	<div class="mb-6 border-b border-[var(--rule)] pb-3">
		<button
			type="button"
			onclick={onBack}
			class="ka-text font-ui cursor-pointer text-xs font-semibold tracking-[0.08em] text-[var(--accent)] uppercase underline-offset-4 hover:underline"
		>
			&larr; {ui.back}
		</button>
	</div>

	<time datetime={post.date} class="font-ui block text-xs font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
		{formatPostDate(post.date, lang)}
	</time>

	<h3 class="ka-text font-display mt-2 text-3xl leading-[1.12] font-bold tracking-tight text-[var(--ink)] @sm:text-5xl">
		{@html post.title}
	</h3>

	{#if post.image}
		<figure class="my-6">
			<img
				src={post.image}
				alt=""
				class="max-h-[520px] w-full border border-[var(--rule)] object-cover object-top"
			/>
		</figure>
	{/if}

	<div class="font-body mt-6 space-y-4 text-lg leading-[1.72] text-[var(--ink)]">
		{#each paragraphs as paragraph, idx}
			<p class="ka-text whitespace-pre-line {idx === 0 ? 'drop-cap' : ''}">{@html paragraph}</p>
		{/each}
	</div>
</article>
