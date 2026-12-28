<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { UiLabels } from '../types';

	interface Props {
		expanded: boolean;
		ui: UiLabels;
		onExpand: () => void;
		children: Snippet;
	}

	let { expanded, ui, onExpand, children }: Props = $props();

	let stageWidth = $state(1280);
	let stageHeight = $state(720);

	const isMobile = $derived(stageWidth < 640);
	const baseW = 1120;
	const baseH = 820;
	const tiltDeg = -27;
	const handAspect = 478 / 855;
	const handWebX = 0.3912;
	const handWebY = 0.331;
	const rad = (tiltDeg * Math.PI) / 180;
	const cosR = Math.cos(rad);
	const sinR = Math.sin(rad);
	const rotatedBaseW = baseW * Math.abs(cosR) + baseH * Math.abs(sinR);

	const cardScale = $derived(
		isMobile
			? Math.min((stageWidth * 0.9) / rotatedBaseW, (stageHeight * 0.44) / baseH)
			: Math.min((stageWidth * 0.44) / baseW, (stageHeight * 0.68) / baseH)
	);

	const cardW = $derived(baseW * cardScale);
	const cardH = $derived(baseH * cardScale);
	const centerY = $derived(isMobile ? stageHeight * 0.02 : -stageHeight * 0.045);

	const contactPoint = $derived.by(() => {
		const lx = -cardW / 2 + cardW * 0.42;
		const ly = cardH / 2;
		return {
			x: stageWidth / 2 + lx * cosR - ly * sinR,
			y: stageHeight / 2 + centerY + lx * sinR + ly * cosR
		};
	});

	const fitBottomHandH = $derived(Math.max(180, (stageHeight - contactPoint.y) / (1 - handWebY)));
	const proportionalHandH = $derived(cardScale * 660);
	const handH = $derived(
		isMobile ? proportionalHandH : Math.min(fitBottomHandH, proportionalHandH * 1.15)
	);
	const handW = $derived(handH * handAspect);
	const handLeft = $derived(contactPoint.x - handW * handWebX);
	const handTop = $derived(contactPoint.y - handH * handWebY);
	const handFadeStyle = $derived(
		handTop + handH < stageHeight - 2
			? 'mask-image: linear-gradient(to bottom, #000 0%, #000 62%, transparent 100%); -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 62%, transparent 100%);'
			: ''
	);

	const transformStyle = $derived(
		expanded
			? 'translate(0, 0) rotate(0deg) scale(1)'
			: `translate(-50%, calc(-50% + ${centerY}px)) rotate(${tiltDeg}deg) scale(${cardScale})`
	);

	const handStyle = $derived(
		`left: ${handLeft}px; top: ${handTop}px; width: ${handW}px; height: ${handH}px; ${handFadeStyle}`
	);
</script>

<div
	bind:clientWidth={stageWidth}
	bind:clientHeight={stageHeight}
	class="relative h-dvh w-full overflow-hidden"
	style="background: radial-gradient(ellipse 65% 60% at 50% 42%, #312921 0%, #1d1814 48%, #0d0b09 100%);"
>
	<div
		class="fixed inset-0 z-10 overflow-hidden transition-opacity duration-500 {expanded
			? 'pointer-events-none opacity-0'
			: 'opacity-100'}"
		style="background: radial-gradient(circle at 50% 44%, rgba(240, 232, 214, 0.08), transparent 55%);"
	></div>

	<img
		src="/images/hand-back.png"
		alt=""
		aria-hidden="true"
		class="pointer-events-none fixed z-15 select-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] {expanded
			? 'translate-y-full opacity-0'
			: 'translate-y-0 opacity-100'}"
		style={handStyle}
	/>

	<div
		class="fixed z-20 origin-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] {expanded
			? 'top-0 left-0 h-dvh w-full overflow-y-auto border-0 shadow-none'
			: 'top-1/2 left-1/2 overflow-hidden border-[14px] border-[#f7f5ef] bg-[#f7f5ef] shadow-[0_32px_70px_rgba(0,0,0,0.78),0_2px_0_#d7d3c8,0_4px_0_#b9b5a9,0_6px_0_#f7f5ef]'}"
		style={expanded
			? 'transform: translate(0, 0) rotate(0deg) scale(1);'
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
				aria-label={ui.readHint}
				class="absolute inset-0 z-10 cursor-pointer border-0 bg-transparent transition-colors hover:bg-white/[0.04] focus:outline-none"
			></button>
		{/if}
	</div>

	<img
		src="/images/hand-holder.png"
		alt=""
		aria-hidden="true"
		class="pointer-events-none fixed z-30 select-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] {expanded
			? 'translate-y-full opacity-0'
			: 'translate-y-0 opacity-100'}"
		style="{handStyle} filter: drop-shadow(4px 6px 12px rgba(0,0,0,0.42));"
	/>

	{#if !expanded}
		<div class="pointer-events-none fixed top-6 left-1/2 z-40 -translate-x-1/2 text-center">
			<span class="font-ui whitespace-nowrap text-[11px] font-medium tracking-[0.2em] text-[#e6e2d6]/80 uppercase sm:text-xs">
				{ui.readHint}
			</span>
		</div>

		<button
			type="button"
			onclick={onExpand}
			aria-label={ui.readHint}
			class="fixed right-5 bottom-5 z-40 flex h-11 w-11 cursor-pointer items-center justify-center border border-[#7ba58e]/60 bg-[#1a1815]/85 text-[#e8ebe6] backdrop-blur-sm transition-colors hover:border-[#89b99e] hover:bg-[#2c5c45] hover:text-white"
		>
			<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
				<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
			</svg>
		</button>
	{/if}
</div>
