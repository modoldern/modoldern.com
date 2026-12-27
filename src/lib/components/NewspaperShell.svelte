<script lang="ts">
	import type { SectionId, SiteBundle, ThemeMode } from '../types';
	import BlogSection from './BlogSection.svelte';
	import ContactSection from './ContactSection.svelte';
	import CvSection from './CvSection.svelte';
	import FaqSection from './FaqSection.svelte';
	import FooterColophon from './FooterColophon.svelte';
	import Masthead from './Masthead.svelte';
	import ProjectsSection from './ProjectsSection.svelte';
	import SectionNav from './SectionNav.svelte';

	interface Props {
		bundle: SiteBundle;
		section: SectionId;
		theme: ThemeMode;
		clock: string;
		interactive?: boolean;
		onSectionChange: (section: SectionId) => void;
		onLangChange: (lang: SiteBundle['lang']) => void;
		onToggleTheme: () => void;
		onMinimize: () => void;
	}

	let {
		bundle,
		section,
		theme,
		clock,
		interactive = true,
		onSectionChange,
		onLangChange,
		onToggleTheme,
		onMinimize
	}: Props = $props();
</script>

<div
	data-theme={theme}
	class="news-paper @container flex min-h-full w-full flex-col {bundle.lang === 'ka' ? 'lang-ka' : ''}"
>
	<div class="mx-auto flex min-h-full w-full max-w-[1120px] flex-col">
		<Masthead
			ui={bundle.ui}
			lang={bundle.lang}
			{theme}
			{clock}
			{onLangChange}
			{onToggleTheme}
			{onMinimize}
			{interactive}
		/>

		<SectionNav ui={bundle.ui} active={section} onSelect={onSectionChange} />

		<main class="flex-1 px-4 py-7 sm:px-8 sm:py-9">
			{#if section === 'cv'}
				<CvSection cv={bundle.cv} />
			{:else if section === 'projects'}
				<ProjectsSection projects={bundle.projects} ui={bundle.ui} />
			{:else if section === 'contact'}
				<ContactSection contact={bundle.contact} ui={bundle.ui} />
			{:else if section === 'faq'}
				<FaqSection faq={bundle.faq} ui={bundle.ui} />
			{:else}
				<BlogSection lang={bundle.lang} ui={bundle.ui} />
			{/if}
		</main>

		<FooterColophon ui={bundle.ui} {interactive} {onMinimize} />
	</div>
</div>
