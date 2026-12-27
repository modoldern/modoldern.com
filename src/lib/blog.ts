import type { BlogPost, LangCode } from './types';

const STORAGE_KEY = 'modoldern_blog_posts_v1';

export function todayIso(): string {
	const now = new Date();
	const y = now.getFullYear();
	const m = String(now.getMonth() + 1).padStart(2, '0');
	const d = String(now.getDate()).padStart(2, '0');
	return `${y}-${m}-${d}`;
}

export function formatPostDate(dateStr: string, lang: LangCode): string {
	if (!dateStr) return '';
	const parts = dateStr.split('-').map(Number);
	if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
	const date = new Date(parts[0], parts[1] - 1, parts[2]);
	const locale = lang === 'az' ? 'az-AZ' : lang === 'ka' ? 'ka-GE' : 'en-US';
	return new Intl.DateTimeFormat(locale, {
		year: 'numeric',
		month: 'long',
		day: 'numeric'
	}).format(date);
}

export function sortPosts(posts: BlogPost[]): BlogPost[] {
	return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function readStoredPosts(): BlogPost[] | null {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? sortPosts(parsed) : null;
	} catch {
		return null;
	}
}

export function saveStoredPosts(posts: BlogPost[]): boolean {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(sortPosts(posts)));
		return true;
	} catch {
		return false;
	}
}

export async function loadInitialPosts(): Promise<BlogPost[]> {
	const stored = readStoredPosts();
	if (stored !== null) return stored;

	try {
		const response = await fetch('/json/blog.json');
		if (!response.ok) return [];
		const data = await response.json();
		return Array.isArray(data) ? sortPosts(data) : [];
	} catch {
		return [];
	}
}

export function createPostId(): string {
	if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
		return crypto.randomUUID();
	}
	return `post-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function splitParagraphs(text: string): string[] {
	return text
		.split(/\n{2,}/)
		.map((part) => part.trim())
		.filter(Boolean);
}

export function buildExcerpt(text: string, max = 210): string {
	const compact = text.replace(/\s+/g, ' ').trim();
	if (compact.length <= max) return compact;
	return `${compact.slice(0, max).trimEnd()}...`;
}

export function readImageAsDataUrl(file: File, maxWidth = 1200): Promise<string> {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onerror = () => reject(new Error('read_failed'));
		reader.onload = () => {
			const img = new Image();
			img.onerror = () => reject(new Error('decode_failed'));
			img.onload = () => {
				const scale = img.width > maxWidth ? maxWidth / img.width : 1;
				const canvas = document.createElement('canvas');
				canvas.width = Math.round(img.width * scale);
				canvas.height = Math.round(img.height * scale);
				const ctx = canvas.getContext('2d');
				if (!ctx) {
					resolve(String(reader.result));
					return;
				}
				ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
				resolve(canvas.toDataURL('image/jpeg', 0.82));
			};
			img.src = String(reader.result);
		};
		reader.readAsDataURL(file);
	});
}

export function exportPostsJson(posts: BlogPost[]): void {
	const blob = new Blob([JSON.stringify(sortPosts(posts), null, 2)], {
		type: 'application/json'
	});
	const url = URL.createObjectURL(blob);
	const link = document.createElement('a');
	link.href = url;
	link.download = 'blog.json';
	document.body.appendChild(link);
	link.click();
	link.remove();
	URL.revokeObjectURL(url);
}
