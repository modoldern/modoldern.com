<script lang="ts">
	import { buildExcerpt, formatPostDate } from '../blog';
	import type { BlogPost, LangCode, UiLabels } from '../types';

	interface Props {
		posts: BlogPost[];
		lang: LangCode;
		ui: UiLabels;
		onRead: (id: string) => void;
		onNew: () => void;
	}

	let { posts, lang, ui, onRead, onNew }: Props = $props();
</script>

{#if posts.length === 0}
	<div class="py-16 text-center">
		<p class="ka-text font-body text-lg text-[var(--ink-muted)]">{ui.emptyBlog}</p>
		<button
			type="button"
			onclick={onNew}
			class="ka-text font-ui mt-5 cursor-pointer border border-[var(--rule-strong)] px-5 py-2 text-xs font-semibold tracking-[0.08em] text-[var(--ink)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
		>
			+ {ui.newPost}
		</button>
	</div>
{:else}
	<div class="divide-y divide-[var(--rule)] border-b border-[var(--rule-strong)]">
		{#each posts as post (post.id)}
			<article class="grid grid-cols-1 gap-4 py-6 @sm:grid-cols-12 @sm:gap-6">
				<div class={post.image ? '@sm:col-span-8' : '@sm:col-span-12'}>
					<time datetime={post.date} class="font-ui block text-xs font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase">
						{formatPostDate(post.date, lang)}
					</time>
					<h3 class="mt-1.5">
						<button
							type="button"
							onclick={() => onRead(post.id)}
							class="font-display cursor-pointer text-left text-2xl leading-tight font-bold text-[var(--ink)] transition-colors hover:text-[var(--accent)] @sm:text-3xl"
						>
							{post.title}
						</button>
					</h3>
					<p class="font-body mt-2.5 text-base leading-relaxed text-[var(--ink-muted)]">
						{buildExcerpt(post.body)}
					</p>
					<button
						type="button"
						onclick={() => onRead(post.id)}
						class="ka-text font-ui mt-3 cursor-pointer text-xs font-semibold tracking-[0.08em] text-[var(--accent)] uppercase underline-offset-4 hover:underline"
					>
						{ui.readMore} &rarr;
					</button>
				</div>

				{#if post.image}
					<button
						type="button"
						onclick={() => onRead(post.id)}
						class="block cursor-pointer overflow-hidden border border-[var(--rule)] @sm:col-span-4"
					>
						<img src={post.image} alt={post.title} class="aspect-[4/3] h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]" />
					</button>
				{/if}
			</article>
		{/each}
	</div>
{/if}
