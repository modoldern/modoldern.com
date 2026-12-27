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
		class="font-mono-ui flex flex-wrap items-center justify-between gap-2 border-y border-[var(--rule-strong)] py-1.5 text-[10px] tracking-[0.14em] uppercase @sm:text-xs"
	>
		<div class="flex items-center gap-3">
			<span class="flex items-center gap-1.5 font-medium">
				<span class="inline-block h-2 w-2 rounded-full bg-[var(--accent)]"></span>
				NO. 01
			</span>
			<span class="hidden text-[var(--ink-muted)] @sm:inline">{today}</span>
			<span class="text-[var(--ink-muted)]">{clock}</span>
		</div>

		{#if interactive}
			<div class="flex items-center gap-1.5 @sm:gap-2">
				<label class="sr-only" for="lang-switcher">Language</label>
				<select
					id="lang-switcher"
					value={lang}
					onchange={handleSelect}
					class="font-mono-ui cursor-pointer border border-[var(--rule-strong)] bg-[var(--paper)] px-2 py-1 text-[10px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] focus:outline-none @sm:text-xs"
				>
					<option value="az">AZ</option>
					<option value="en">EN</option>
					<option value="ka">KA</option>
				</select>

				<button
					type="button"
					onclick={onToggleTheme}
					class="font-mono-ui cursor-pointer border border-[var(--rule-strong)] bg-[var(--paper)] px-2.5 py-1 text-[10px] font-medium text-[var(--ink)] uppercase transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] @sm:text-xs"
				>
					{theme === 'dark' ? 'LIGHT' : 'DARK'}
				</button>

				<button
					type="button"
					onclick={onMinimize}
					aria-label="Fold back to magazine view"
					title="Fold view (Esc)"
					class="font-mono-ui flex cursor-pointer items-center gap-1 border border-[var(--accent)] bg-[var(--accent-soft)] px-2.5 py-1 text-[10px] font-semibold text-[var(--accent)] uppercase transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] @sm:text-xs"
				>
					<svg class="h-3 w-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8">
						<path d="M6 2v4H2M10 14v-4h4M2 14l4-4M14 2l-4 4" />
					</svg>
					<span class="hidden @sm:inline">FOLD</span>
				</button>
			</div>
		{:else}
			<div class="text-[var(--ink-muted)]">MODOLDERN.COM</div>
		{/if}
	</div>

	<div class="grid grid-cols-12 items-center gap-2 py-4 @sm:py-5">
		<div class="col-span-3 hidden border-r border-[var(--rule)] pr-3 @sm:block">
			<div class="font-mono-ui text-[10px] tracking-[0.18em] text-[var(--ink-muted)] uppercase">
				Edition
			</div>
			<div class="ka-text mt-1 text-xs font-semibold">{@html ui.welcome}</div>
		</div>

		<div class="col-span-12 text-center @sm:col-span-6">
			<h1
				class="font-display text-4xl font-black tracking-[0.06em] uppercase @sm:text-6xl @lg:text-7xl"
			>
				MODOLDERN
			</h1>
			<p class="font-mono-ui mt-1 text-[10px] tracking-[0.22em] text-[var(--ink-muted)] uppercase @sm:text-xs">
				Rashad Kurbanov &mdash; Web Developer &amp; Teacher
			</p>
		</div>

		<div class="col-span-3 hidden items-center justify-end gap-2.5 border-l border-[var(--rule)] pl-3 @sm:flex">
			<div class="text-right">
				<div class="font-mono-ui text-[10px] tracking-[0.16em] text-[var(--ink-muted)] uppercase">
					Archive
				</div>
				<div class="font-mono-ui mt-0.5 text-xs font-semibold">TBILISI &bull; GE</div>
			</div>
			<img
				src="/images/profil.png"
				alt="Rashad Kurbanov"
				class="print-photo h-11 w-11 border border-[var(--rule-strong)] object-cover"
			/>
		</div>
	</div>

	<div class="border-t-2 border-b border-[var(--rule-strong)] py-[2px]"></div>
</header>
