<script lang="ts">
	import type { BlogPost, LangCode, UiLabels } from '../types';
	import BlogArticle from './BlogArticle.svelte';
	import BlogList from './BlogList.svelte';

	interface Props {
		posts: BlogPost[];
		lang: LangCode;
		ui: UiLabels;
	}

	let { posts, lang, ui }: Props = $props();

	let selectedId = $state<string | null>(null);
	const selectedPost = $derived(posts.find((item) => item.id === selectedId) ?? null);
</script>

<section class="w-full">
	<div class="border-b border-[var(--rule-strong)] pb-3">
		<h2 class="ka-text font-display text-3xl font-semibold tracking-tight @sm:text-4xl">
			{ui.blog}
		</h2>
	</div>

	{#if selectedPost}
		<BlogArticle post={selectedPost} {lang} {ui} onBack={() => (selectedId = null)} />
	{:else}
		<BlogList {posts} {lang} {ui} onRead={(id) => (selectedId = id)} />
	{/if}
</section>
