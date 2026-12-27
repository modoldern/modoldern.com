<script lang="ts">
	import type { LangCode, ThemeMode, UiLabels } from '../types';

	interface Props {
		ui: UiLabels;
		lang: LangCode;
		theme: ThemeMode;
		clock: string;
		onLangChange: (lang: LangCode) => void;
		onToggleTheme: () => void;
		onMinimize: () => void;
		interactive?: boolean;
	}

	let {
		ui,
		lang,
		theme,
		clock,
		onLangChange,
		onToggleTheme,
		onMinimize,
		interactive = true
	}: Props = $props();

	const today = $derived(
		new Intl.DateTimeFormat(lang === 'az' ? 'az-AZ' : lang === 'ka' ? 'ka-GE' : 'en-US', {
			weekday: 'short',
			day: '2-digit',
			month: 'short',
			year: 'numeric'
		}).format(new Date())
	);

	function handleSelect(event: Event): void {
		const target = event.currentTarget as HTMLSelectElement;
		onLangChange(target.value as LangCode);
	}
</script>

<header class="px-4 pt-3 @sm:px-8 @sm:pt-5">
	<div
		class="font-ui flex flex-wrap items-center justify-between gap-2 border-y border-[var(--rule-strong)] py-1.5 text-[11px] font-medium tracking-[0.06em] @sm:text-xs"
	>
		<div class="flex items-center gap-3 text-[var(--ink-muted)]">
			<span class="hidden @sm:inline">{today}</span>
			<span>{clock}</span>
		</div>

		{#if interactive}
			<div class="flex items-center gap-1.5 @sm:gap-2">
				<label class="sr-only" for="lang-switcher">Language</label>
				<select
					id="lang-switcher"
					value={lang}
					onchange={handleSelect}
					class="font-ui cursor-pointer border border-[var(--rule)] bg-transparent px-2 py-1 text-[11px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] focus:outline-none @sm:text-xs"
				>
					<option value="az" class="bg-[var(--paper)] text-[var(--ink)]">AZ</option>
					<option value="en" class="bg-[var(--paper)] text-[var(--ink)]">EN</option>
					<option value="ka" class="bg-[var(--paper)] text-[var(--ink)]">KA</option>
				</select>

				<button
					type="button"
					onclick={onToggleTheme}
					class="ka-text font-ui cursor-pointer border border-[var(--rule)] bg-transparent px-2.5 py-1 text-[11px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] @sm:text-xs"
				>
					{theme === 'dark' ? ui.light : ui.dark}
				</button>

				<button
					type="button"
					onclick={onMinimize}
					aria-label={ui.fold}
					title="{ui.fold} (Esc)"
					class="ka-text font-ui flex cursor-pointer items-center gap-1.5 border border-[var(--accent)] bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] @sm:text-xs"
				>
					<svg class="h-3 w-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8">
						<path d="M6 2v4H2M10 14v-4h4M2 14l4-4M14 2l-4 4" />
					</svg>
					<span class="hidden @sm:inline">{ui.fold}</span>
				</button>
			</div>
		{:else}
			<div class="font-ui text-[11px] tracking-[0.1em] text-[var(--ink-muted)] uppercase">
				modoldern.com
			</div>
		{/if}
	</div>

	<div class="grid grid-cols-12 items-center gap-2 py-5 @sm:py-6">
		<div class="col-span-3 hidden pr-3 @sm:block">
			<div class="ka-text font-body text-sm text-[var(--ink-muted)]">{@html ui.welcome}</div>
		</div>

		<div class="col-span-12 text-center @sm:col-span-6">
			<h1
				class="font-display text-4xl leading-none font-bold tracking-[0.04em] @sm:text-6xl @lg:text-[4.25rem]"
			>
				MODOLDERN
			</h1>
			<p class="font-ui mt-2 text-xs tracking-[0.18em] text-[var(--ink-muted)] uppercase">
				Rashad Kurbanov
			</p>
		</div>

		<div class="col-span-3 hidden pl-3 text-right @sm:block">
			<div class="font-ui text-xs font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
				Tbilisi, Georgia
			</div>
		</div>
	</div>

	<div class="border-t-2 border-b border-[var(--rule-strong)] py-[2px]"></div>
</header>
