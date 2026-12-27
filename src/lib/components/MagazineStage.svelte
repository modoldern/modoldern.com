<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { LangCode } from '../types';

	interface Props {
		expanded: boolean;
		lang: LangCode;
		onExpand: () => void;
		children: Snippet;
	}

	let { expanded, lang, onExpand, children }: Props = $props();

	let stageWidth = $state(1280);
	let stageHeight = $state(720);

	const isMobile = $derived(stageWidth < 640);
	const baseW = 1120;
	const baseH = 820;

	const cardScale = $derived(
		isMobile
			? Math.min((stageWidth * 0.72) / baseW, (stageHeight * 0.52) / baseH)
			: Math.min((stageWidth * 0.44) / baseW, (stageHeight * 0.68) / baseH)
	);

	const cardW = $derived(baseW * cardScale);
	const tiltDeg = $derived(isMobile ? -18 : -27);
	const handHeightPct = $derived(isMobile ? 35 : 44);
	const centerY = $derived(
		isMobile
			? stageHeight * 0.5 - (stageHeight * (handHeightPct / 100) + cardW * 0.28)
			: -stageHeight * 0.045
	);

	const hintText = $derived(
		lang === 'az'
			? 'OXUMAQ ÜÇÜN QƏZETƏ KLİKLƏ'
			: lang === 'ka'
				? 'CLICK TO READ EDITION'
				: 'CLICK THE PAPER TO READ'
	);

	const transformStyle = $derived(
		expanded
			? 'translate(-50%, -50%) rotate(0deg) scale(1)'
			: `translate(-50%, calc(-50% + ${centerY}px)) rotate(${tiltDeg}deg) scale(${cardScale})`
	);
</script>

<div
	bind:clientWidth={stageWidth}
	bind:clientHeight={stageHeight}
	class="relative h-screen w-screen overflow-hidden"
	style="background: radial-gradient(ellipse 65% 60% at 50% 42%, #312921 0%, #1d1814 48%, #0d0b09 100%);"
>
	<div
		class="fixed inset-0 z-10 overflow-hidden transition-opacity duration-500 {expanded
			? 'pointer-events-none opacity-0'
			: 'opacity-100'}"
		style="background: radial-gradient(circle at 50% 44%, rgba(240, 232, 214, 0.08), transparent 55%);"
	></div>

	<div
		class="fixed top-1/2 left-1/2 z-20 origin-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] {expanded
			? 'h-screen w-screen overflow-y-auto border-0 shadow-none'
			: 'overflow-hidden border-[14px] border-[#f4f2ec] bg-[#f4f2ec] shadow-[0_32px_70px_rgba(0,0,0,0.78),0_2px_0_#d7d3c8,0_4px_0_#b9b5a9,0_6px_0_#f4f2ec]'}"
		style={expanded
			? 'transform: translate(-50%, -50%) rotate(0deg) scale(1);'
			: `width: ${baseW}px; height: ${baseH}px; transform: ${transformStyle};`}
	>
		<div class="relative h-full w-full {expanded ? '' : 'pointer-events-none select-none'}">
			{@render children()}
			{#if !expanded}
				<div
					class="pointer-events-none absolute inset-0"
					style="background: linear-gradient(115deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.03) 34%, transparent 52%, rgba(0,0,0,0.14) 100%);"
				></div>
			{/if}
		</div>

		{#if !expanded}
			<button
				type="button"
				onclick={onExpand}
				aria-label="Open Modoldern newspaper"
				class="absolute inset-0 z-10 cursor-pointer border-0 bg-transparent transition-colors hover:bg-white/[0.04] focus:outline-none"
			></button>
		{/if}
	</div>

	<img
		src="/images/hand-holder.png"
		alt=""
		aria-hidden="true"
		class="pointer-events-none fixed bottom-0 left-1/2 z-30 origin-bottom select-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] {expanded
			? 'translate-y-full opacity-0'
			: 'translate-y-0 opacity-100'}"
		style="height: {handHeightPct}vh; transform: translateX(calc(-50% + {isMobile ? 2 : Math.min(18, cardW * 0.03)}px)) {expanded ? 'translateY(110%)' : 'translateY(0)'}; filter: drop-shadow(0 -12px 26px rgba(0,0,0,0.5));"
	/>

	{#if !expanded}
		<div class="pointer-events-none fixed top-6 left-1/2 z-40 -translate-x-1/2 text-center">
			<span class="font-mono-ui whitespace-nowrap text-[10px] tracking-[0.22em] text-[#e6e2d6]/75 sm:text-xs">
				{hintText}
			</span>
		</div>

		<button
			type="button"
			onclick={onExpand}
			aria-label="Expand full screen"
			title="Read full screen"
			class="fixed right-5 bottom-5 z-40 flex h-11 w-11 cursor-pointer items-center justify-center border border-[#7ba58e]/60 bg-[#1a1815]/85 text-[#e8ebe6] backdrop-blur-sm transition-colors hover:border-[#89b99e] hover:bg-[#2c5c45] hover:text-white"
		>
			<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
				<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
			</svg>
		</button>
	{/if}
</div>
