<script lang="ts">
	import { buildExcerpt, formatPostDate } from '../blog';
	import type { BlogPost, LangCode, UiLabels } from '../types';

	interface Props {
		posts: BlogPost[];
		lang: LangCode;
		ui: UiLabels;
		onRead: (id: string) => void;
	}

	let { posts, lang, ui, onRead }: Props = $props();
</script>

{#if posts.length === 0}
	<div class="py-16 text-center">
		<p class="font-body text-lg text-[var(--ink-muted)]">{ui.emptyBlog}</p>
	</div>
{:else}
	<div class="divide-y divide-[var(--rule)] border-b border-[var(--rule-strong)]">
		{#each posts as post (post.id)}
			<article class="flex flex-col gap-5 py-6 @sm:flex-row @sm:items-start @sm:justify-between @sm:gap-8">
				<div class="min-w-0 flex-1">
					<time datetime={post.date} class="font-ui block text-xs font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase">
						{formatPostDate(post.date, lang)}
					</time>
					<h3 class="mt-1.5">
						<button
							type="button"
							onclick={() => onRead(post.id)}
							class="font-display cursor-pointer text-left text-2xl leading-tight font-bold text-[var(--ink)] transition-colors hover:text-[var(--accent)] @sm:text-3xl"
						>
							{@html post.title}
						</button>
					</h3>
					<p class="font-body mt-2.5 text-base leading-relaxed text-[var(--ink-muted)]">
						{buildExcerpt(post.body)}
					</p>
					<button
						type="button"
						onclick={() => onRead(post.id)}
						class="font-ui mt-3 cursor-pointer text-xs font-semibold tracking-[0.08em] text-[var(--accent)] uppercase underline-offset-4 hover:underline"
					>
						{ui.readMore} &rarr;
					</button>
				</div>

				{#if post.image}
					<button
						type="button"
						onclick={() => onRead(post.id)}
						class="block w-full shrink-0 cursor-pointer overflow-hidden border border-[var(--rule)] @sm:w-[220px]"
					>
						<img src={post.image} alt="" class="aspect-[4/3] block w-full object-cover object-[50%_28%] transition-transform duration-300 hover:scale-[1.02]" />
					</button>
				{/if}
			</article>
		{/each}
	</div>
{/if}
