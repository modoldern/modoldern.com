<script lang="ts">
	import { createSnakeGame, type SnakeController } from '../snake';
	import type { ThemeMode, UiLabels } from '../types';

	interface Props {
		ui: UiLabels;
		theme: ThemeMode;
	}

	let { ui, theme }: Props = $props();

	let canvasEl = $state<HTMLCanvasElement | null>(null);
	let score = $state(0);
	let controller: SnakeController | null = null;

	function steer(x: number, y: number): void {
		controller?.steer(x, y);
	}

	$effect(() => {
		if (!canvasEl) return;
		score = 0;
		controller = createSnakeGame(
			canvasEl,
			() => theme,
			(value) => {
				score = value;
			}
		);
		return () => {
			controller?.destroy();
			controller = null;
		};
	});
</script>

<section>
	<div class="mb-5 flex flex-wrap items-end justify-between gap-2 border-b-2 border-[var(--rule-strong)] pb-3">
		<div>
			<div class="font-mono-ui text-[10px] tracking-[0.2em] text-[var(--accent)] uppercase">
				Sunday Supplement &bull; Diversion
			</div>
			<h2 class="ka-text font-display mt-1 text-3xl font-black tracking-tight sm:text-4xl">
				{ui.games}
			</h2>
		</div>
		<span class="font-mono-ui border border-[var(--accent)] bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent)] uppercase">
			Score: {score}
		</span>
	</div>

	<p class="ka-text font-mono-ui mb-4 hidden text-center text-xs text-[var(--ink-muted)] sm:block">
		{@html ui.desk}
	</p>
	<p class="ka-text font-mono-ui mb-4 block text-center text-xs text-[var(--ink-muted)] sm:hidden">
		{@html ui.mb}
	</p>

	<div class="relative mx-auto w-full max-w-[560px] select-none border border-[var(--rule-strong)] bg-[var(--paper-alt)] p-3 sm:p-4">
		<div class="relative aspect-[1.876/1] w-full">
			<img
				src="/images/nokia.png"
				alt="Nokia N-Gage"
				class="print-photo block h-full w-full object-contain"
			/>
			<svg
				class="absolute top-[17.6%] left-[10.2%] w-[13.8%] cursor-pointer"
				viewBox="0 0 140 140"
				role="group"
				aria-label="Direction pad"
			>
				<circle cx="70" cy="70" r="68" fill="transparent" />
				<path
					d="M70 70 L 20 20 A 70 70 0 0 1 120 20 Z"
					fill="transparent"
					class="active:fill-[var(--accent)]/40"
					role="button"
					tabindex="0"
					aria-label="Up"
					onclick={() => steer(0, -1)}
					onkeydown={(e) => e.key === 'Enter' && steer(0, -1)}
				/>
				<path
					d="M70 70 L 120 20 A 70 70 0 0 1 120 120 Z"
					fill="transparent"
					class="active:fill-[var(--accent)]/40"
					role="button"
					tabindex="0"
					aria-label="Right"
					onclick={() => steer(1, 0)}
					onkeydown={(e) => e.key === 'Enter' && steer(1, 0)}
				/>
				<path
					d="M70 70 L 120 120 A 70 70 0 0 1 20 120 Z"
					fill="transparent"
					class="active:fill-[var(--accent)]/40"
					role="button"
					tabindex="0"
					aria-label="Down"
					onclick={() => steer(0, 1)}
					onkeydown={(e) => e.key === 'Enter' && steer(0, 1)}
				/>
				<path
					d="M70 70 L 20 120 A 70 70 0 0 1 20 20 Z"
					fill="transparent"
					class="active:fill-[var(--accent)]/40"
					role="button"
					tabindex="0"
					aria-label="Left"
					onclick={() => steer(-1, 0)}
					onkeydown={(e) => e.key === 'Enter' && steer(-1, 0)}
				/>
			</svg>
			<canvas
				bind:this={canvasEl}
				class="absolute top-[10%] left-1/2 h-[59%] w-[25.8%] -translate-x-1/2 border border-[var(--rule-strong)]"
			></canvas>
		</div>
	</div>
</section>
