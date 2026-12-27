import type { BlogPost, LangCode } from './types';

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

export function splitParagraphs(text: string): string[] {
	return text
		.split(/\n{2,}/)
		.map((part) => part.trim())
		.filter(Boolean);
}

export function buildExcerpt(text: string, max = 240): string {
	const plain = text.replace(/<[^>]*>/g, '');
	const compact = plain.replace(/\s+/g, ' ').trim();
	if (compact.length <= max) return compact;
	return `${compact.slice(0, max).trimEnd()}...`;
}
