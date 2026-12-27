<script lang="ts">
	import { onMount } from 'svelte';
	import {
		createPostId,
		exportPostsJson,
		loadInitialPosts,
		saveStoredPosts,
		sortPosts
	} from '../blog';
	import type { BlogPost, LangCode, UiLabels } from '../types';
	import BlogArticle from './BlogArticle.svelte';
	import BlogEditor from './BlogEditor.svelte';
	import BlogList from './BlogList.svelte';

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
		const id = editingPost?.id ?? createPostId();
		const nextPosts = editingPost
			? sortPosts(posts.map((item) => (item.id === id ? { ...item, ...draft } : item)))
			: sortPosts([{ id, ...draft }, ...posts]);

		if (!saveStoredPosts(nextPosts)) {
			storageError = ui.imageError;
			return;
		}

		posts = nextPosts;
		editingPost = null;
		storageError = null;
		selectedId = id;
		mode = 'read';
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
	{:else}
		<BlogList {posts} {lang} {ui} onRead={openArticle} onNew={() => openComposer(null)} />
	{/if}
</section>
