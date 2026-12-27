<script lang="ts">
	import { readImageAsDataUrl, todayIso } from '../blog';
	import type { BlogPost, UiLabels } from '../types';

	interface Props {
		ui: UiLabels;
		post: BlogPost | null;
		errorText: string | null;
		onSave: (draft: { date: string; title: string; body: string; image?: string }) => void;
		onCancel: () => void;
	}

	let { ui, post, errorText, onSave, onCancel }: Props = $props();

	let date = $state(todayIso());
	let title = $state('');
	let body = $state('');
	let image = $state('');
	let localError = $state<string | null>(null);
	let uploading = $state(false);

	$effect(() => {
		date = post?.date ?? todayIso();
		title = post?.title ?? '';
		body = post?.body ?? '';
		image = post?.image ?? '';
		localError = null;
	});

	async function handleFileChange(event: Event): Promise<void> {
		const input = event.currentTarget as HTMLInputElement;
		const file = input.files?.[0];
		if (!file) return;
		localError = null;
		uploading = true;
		try {
			image = await readImageAsDataUrl(file);
		} catch {
			localError = ui.imageError;
		} finally {
			uploading = false;
			input.value = '';
		}
	}

	function handleSubmit(event: SubmitEvent): void {
		event.preventDefault();
		const cleanTitle = title.trim();
		const cleanBody = body.trim();
		const cleanDate = date.trim();
		if (!cleanDate || !cleanTitle || !cleanBody) {
			localError = ui.validationError;
			return;
		}
		localError = null;
		onSave({
			date: cleanDate,
			title: cleanTitle,
			body: cleanBody,
			image: image.trim() || undefined
		});
	}
</script>

<form onsubmit={handleSubmit} class="space-y-5 border-t border-[var(--rule)] pt-5">
	<div class="grid grid-cols-1 gap-4 @sm:grid-cols-12">
		<label class="block @sm:col-span-4">
			<span class="ka-text font-ui mb-1.5 block text-xs font-semibold tracking-[0.08em] text-[var(--ink-muted)] uppercase">
				{ui.date}
			</span>
			<input
				type="date"
				bind:value={date}
				required
				class="font-ui w-full border border-[var(--rule-strong)] bg-transparent px-3 py-2 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
			/>
		</label>

		<label class="block @sm:col-span-8">
			<span class="ka-text font-ui mb-1.5 block text-xs font-semibold tracking-[0.08em] text-[var(--ink-muted)] uppercase">
				{ui.title}
			</span>
			<input
				type="text"
				bind:value={title}
				placeholder={ui.titlePlaceholder}
				required
				class="font-display w-full border border-[var(--rule-strong)] bg-transparent px-3 py-2 text-lg font-medium text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--accent)] focus:outline-none"
			/>
		</label>
	</div>

	<div class="space-y-2.5">
		<span class="ka-text font-ui block text-xs font-semibold tracking-[0.08em] text-[var(--ink-muted)] uppercase">
			{ui.image}
		</span>
		<div class="flex flex-col gap-2.5 @sm:flex-row @sm:items-center">
			<input
				type="text"
				inputmode="url"
				bind:value={image}
				placeholder={ui.imageUrlPlaceholder}
				class="font-ui min-w-0 flex-1 border border-[var(--rule)] bg-transparent px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--accent)] focus:outline-none"
			/>
			<label class="ka-text font-ui inline-flex shrink-0 cursor-pointer items-center justify-center border border-[var(--rule-strong)] px-3.5 py-2 text-xs font-semibold tracking-[0.06em] text-[var(--ink)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]">
				<span>{uploading ? '...' : ui.uploadImage}</span>
				<input type="file" accept="image/*" onchange={handleFileChange} class="sr-only" />
			</label>
		</div>

		{#if image.trim()}
			<div class="space-y-2 pt-1">
				<img
					src={image.trim()}
					alt={title || ui.image}
					class="max-h-72 w-auto border border-[var(--rule)] object-cover"
				/>
				<button
					type="button"
					onclick={() => (image = '')}
					class="ka-text font-ui cursor-pointer text-xs font-semibold text-[var(--danger)] underline-offset-4 hover:underline"
				>
					{ui.removeImage}
				</button>
			</div>
		{/if}
	</div>

	<label class="block">
		<span class="ka-text font-ui mb-1.5 block text-xs font-semibold tracking-[0.08em] text-[var(--ink-muted)] uppercase">
			{ui.body}
		</span>
		<textarea
			bind:value={body}
			rows="9"
			required
			placeholder={ui.bodyPlaceholder}
			class="font-body w-full resize-y border border-[var(--rule-strong)] bg-transparent px-3 py-2.5 text-base leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--accent)] focus:outline-none"
		></textarea>
	</label>

	{#if localError || errorText}
		<p class="font-ui text-xs font-semibold text-[var(--danger)]">
			{localError ?? errorText}
		</p>
	{/if}

	<div class="flex flex-wrap items-center gap-3 pt-1">
		<button
			type="submit"
			class="ka-text font-ui cursor-pointer border border-[var(--accent)] bg-[var(--accent)] px-5 py-2 text-xs font-semibold tracking-[0.08em] text-[var(--accent-ink)] uppercase transition-opacity hover:opacity-90"
		>
			{post ? ui.save : ui.publish}
		</button>
		<button
			type="button"
			onclick={onCancel}
			class="ka-text font-ui cursor-pointer border border-[var(--rule)] px-4 py-2 text-xs font-semibold tracking-[0.08em] text-[var(--ink)] uppercase transition-colors hover:border-[var(--rule-strong)]"
		>
			{ui.cancel}
		</button>
	</div>
</form>
