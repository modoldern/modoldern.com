<script lang="ts">
	import type { SectionId, SiteBundle, ThemeMode } from '../types';
	import ContactSection from './ContactSection.svelte';
	import CvSection from './CvSection.svelte';
	import FaqSection from './FaqSection.svelte';
	import FooterColophon from './FooterColophon.svelte';
	import Masthead from './Masthead.svelte';
	import ProjectsSection from './ProjectsSection.svelte';
	import SectionNav from './SectionNav.svelte';
	import SnakeSection from './SnakeSection.svelte';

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
	<div class="mx-auto flex min-h-full w-full max-w-[1180px] flex-col">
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

		<main class="flex-1 px-4 py-6 sm:px-8 sm:py-8">
			{#if section === 'cv'}
				<CvSection
					cv={bundle.cv}
					projects={bundle.projects}
					contact={bundle.contact}
					ui={bundle.ui}
					onNavigate={onSectionChange}
				/>
			{:else if section === 'projects'}
				<ProjectsSection projects={bundle.projects} ui={bundle.ui} />
			{:else if section === 'contact'}
				<ContactSection contact={bundle.contact} ui={bundle.ui} />
			{:else if section === 'faq'}
				<FaqSection faq={bundle.faq} ui={bundle.ui} />
			{:else}
				<SnakeSection ui={bundle.ui} {theme} />
			{/if}
		</main>

		<FooterColophon {interactive} {onMinimize} />
	</div>
</div>
