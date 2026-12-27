<script lang="ts">
	import { onMount } from 'svelte';
	import MagazineStage from '$lib/components/MagazineStage.svelte';
	import NewspaperShell from '$lib/components/NewspaperShell.svelte';
	import { loadSiteBundle } from '$lib/data';
	import {
		loadSavedLang,
		loadSavedSection,
		loadSavedTheme,
		saveLang,
		saveSection,
		saveTheme
	} from '$lib/prefs';
	import type { LangCode, SectionId, SiteBundle, ThemeMode } from '$lib/types';

	let lang = $state<LangCode>(loadSavedLang());
	let section = $state<SectionId>(loadSavedSection());
	let theme = $state<ThemeMode>(loadSavedTheme());
	let expanded = $state(false);
	let bundle = $state<SiteBundle | null>(null);
	let errorText = $state<string | null>(null);
	let clock = $state(formatClock());

	function formatClock(): string {
		const now = new Date();
		const h = String(now.getHours()).padStart(2, '0');
		const m = String(now.getMinutes()).padStart(2, '0');
		return `${h}:${m}`;
	}

	async function loadLanguage(target: LangCode): Promise<void> {
		errorText = null;
		try {
			bundle = await loadSiteBundle(target);
			lang = target;
			saveLang(target);
			document.documentElement.lang = target;
		} catch (error) {
			errorText = error instanceof Error ? error.message : 'Unable to load JSON data';
		}
	}

	function handleSectionChange(next: SectionId): void {
		section = next;
		saveSection(next);
	}

	function handleToggleTheme(): void {
		theme = theme === 'dark' ? 'light' : 'dark';
		saveTheme(theme);
	}

	function handleExpand(): void {
		expanded = true;
	}

	function handleMinimize(): void {
		expanded = false;
	}

	onMount(() => {
		loadLanguage(lang);
	});

	$effect(() => {
		const timer = setInterval(() => {
			clock = formatClock();
		}, 30000);
		return () => clearInterval(timer);
	});

	$effect(() => {
		function onKeyDown(event: KeyboardEvent): void {
			if (event.key === 'Escape' && expanded) {
				expanded = false;
			}
		}
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	});
</script>

{#if bundle}
	<MagazineStage {expanded} ui={bundle.ui} onExpand={handleExpand}>
		<NewspaperShell
			{bundle}
			{section}
			{theme}
			{clock}
			interactive={expanded}
			onSectionChange={handleSectionChange}
			onLangChange={loadLanguage}
			onToggleTheme={handleToggleTheme}
			onMinimize={handleMinimize}
		/>
	</MagazineStage>
{:else if errorText}
	<div class="flex h-screen w-screen items-center justify-center bg-[#12100d] p-6 text-center text-[#eceae2]">
		<div class="max-w-md border border-[#444] p-6">
			<p class="font-ui text-xs tracking-[0.2em] uppercase">Load Error</p>
			<p class="font-body mt-2 text-sm text-[#a6a49a]">{errorText}</p>
		</div>
	</div>
{:else}
	<div class="flex h-screen w-screen items-center justify-center bg-[#12100d] text-[#eceae2]">
		<span class="font-ui text-xs tracking-[0.28em] uppercase">MODOLDERN</span>
	</div>
{/if}
