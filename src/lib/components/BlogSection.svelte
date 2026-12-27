<script lang="ts">
	import { onMount } from 'svelte';
	import {
		buildExcerpt,
		createPostId,
		exportPostsJson,
		formatPostDate,
		loadInitialPosts,
		saveStoredPosts,
		sortPosts
	} from '../blog';
	import type { BlogPost, LangCode, UiLabels } from '../types';
	import BlogArticle from './BlogArticle.svelte';
	import BlogEditor from './BlogEditor.svelte';

	interface Props {
		lang: LangCode;
		ui: UiLabels;
	}

	let { lang, ui }: Props = $props();

	let posts = $state<BlogPost[]>([]);
	let mode = $state<'list' | 'read' | 'write'>('list');
	let selectedId = $state<string | null>(null);
	let editingPost = $state<BlogPost | null>(null);
	let storageError = $state<string | null>(null);

	const selectedPost = $derived(posts.find((item) => item.id === selectedId) ?? null);

	onMount(async () => {
		posts = await loadInitialPosts();
	});

	function openComposer(target: BlogPost | null): void {
		editingPost = target;
		storageError = null;
		mode = 'write';
	}

	function openArticle(id: string): void {
		selectedId = id;
		mode = 'read';
	}

	function handleSave(draft: { date: string; title: string; body: string; image?: string }): void {
		const nextPosts = editingPost
			? sortPosts(
					posts.map((item) => (item.id === editingPost?.id ? { ...item, ...draft } : item))
				)
			: sortPosts([{ id: createPostId(), ...draft }, ...posts]);

		if (!saveStoredPosts(nextPosts)) {
			storageError = ui.imageError;
			return;
		}

		posts = nextPosts;
		const savedId = editingPost ? editingPost.id : nextPosts.find((p) => p.title === draft.title && p.date === draft.date)?.id ?? null;
		editingPost = null;
		storageError = null;
		if (savedId) {
			selectedId = savedId;
			mode = 'read';
		} else {
			mode = 'list';
		}
	}

	function handleDelete(): void {
		if (!selectedId) return;
		const nextPosts = posts.filter((item) => item.id !== selectedId);
		saveStoredPosts(nextPosts);
		posts = nextPosts;
		selectedId = null;
		mode = 'list';
	}
</script>

<section class="mx-auto max-w-4xl">
	<div class="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--rule-strong)] pb-3">
		<h2 class="ka-text font-display text-3xl font-semibold tracking-tight @sm:text-4xl">
			{ui.blog}
		</h2>

		<div class="flex items-center gap-2.5">
			{#if posts.length > 0 && mode === 'list'}
				<button
					type="button"
					onclick={() => exportPostsJson(posts)}
					class="font-ui cursor-pointer border border-[var(--rule)] px-3 py-1.5 text-xs font-semibold tracking-[0.06em] text-[var(--ink-muted)] uppercase transition-colors hover:border-[var(--rule-strong)] hover:text-[var(--ink)]"
				>
					{ui.exportJson}
				</button>
			{/if}

			{#if mode !== 'write'}
				<button
					type="button"
					onclick={() => openComposer(null)}
					class="ka-text font-ui cursor-pointer border border-[var(--accent)] bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold tracking-[0.08em] text-[var(--accent-ink)] uppercase transition-opacity hover:opacity-90"
				>
					+ {ui.newPost}
				</button>
			{/if}
		</div>
	</div>

	{#if mode === 'write'}
		<BlogEditor
			{ui}
			post={editingPost}
			errorText={storageError}
			onSave={handleSave}
			onCancel={() => {
				editingPost = null;
				storageError = null;
				mode = selectedPost ? 'read' : 'list';
			}}
		/>
	{:else if mode === 'read' && selectedPost}
		<BlogArticle
			post={selectedPost}
			{lang}
			{ui}
			onBack={() => (mode = 'list')}
			onEdit={() => openComposer(selectedPost)}
			onDelete={handleDelete}
		/>
	{:else if posts.length === 0}
		<div class="py-16 text-center">
			<p class="ka-text font-body text-lg text-[var(--ink-muted)]">{ui.emptyBlog}</p>
			<button
				type="button"
				onclick={() => openComposer(null)}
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
						<time
							datetime={post.date}
							class="font-ui block text-xs font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase"
						>
							{formatPostDate(post.date, lang)}
						</time>
						<h3 class="mt-1.5">
							<button
								type="button"
								onclick={() => openArticle(post.id)}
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
							onclick={() => openArticle(post.id)}
							class="ka-text font-ui mt-3 cursor-pointer text-xs font-semibold tracking-[0.08em] text-[var(--accent)] uppercase underline-offset-4 hover:underline"
						>
							{ui.readMore} &rarr;
						</button>
					</div>

					{#if post.image}
						<button
							type="button"
							onclick={() => openArticle(post.id)}
							class="block cursor-pointer overflow-hidden border border-[var(--rule)] @sm:col-span-4"
						>
							<img
								src={post.image}
								alt={post.title}
								class="aspect-[4/3] h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
							/>
						</button>
					{/if}
				</article>
			{/each}
		</div>
	{/if}
</section>
