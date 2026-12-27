import type { BlogPost, LangCode } from './types';

const MONTHS: Record<LangCode, string[]> = {
	az: [
		'yanvar',
		'fevral',
		'mart',
		'aprel',
		'may',
		'iyun',
		'iyul',
		'avqust',
		'sentyabr',
		'oktyabr',
		'noyabr',
		'dekabr'
	],
	en: [
		'January',
		'February',
		'March',
		'April',
		'May',
		'June',
		'July',
		'August',
		'September',
		'October',
		'November',
		'December'
	],
	ka: [
		'იანვარი',
		'თებერვალი',
		'მარტი',
		'აპრილი',
		'მაისი',
		'ივნისი',
		'ივლისი',
		'აგვისტო',
		'სექტემბერი',
		'ოქტომბერი',
		'ნოემბერი',
		'დეკემბერი'
	]
};

const WEEKDAYS: Record<LangCode, string[]> = {
	az: ['Bazar', 'Bazar ertəsi', 'Çərşənbə axşamı', 'Çərşənbə', 'Cümə axşamı', 'Cümə', 'Şənbə'],
	en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
	ka: ['კვირა', 'ორშაბათი', 'სამშაბათი', 'ოთხშაბათი', 'ხუთშაბათი', 'პარასკევი', 'შაბათი']
};

export function formatHeaderDate(date: Date, lang: LangCode): string {
	const day = date.getDate();
	const month = MONTHS[lang][date.getMonth()];
	const year = date.getFullYear();
	const weekday = WEEKDAYS[lang][date.getDay()];
	if (lang === 'en') {
		return `${weekday}, ${month} ${day}, ${year}`;
	}
	return `${weekday}, ${day} ${month} ${year}`;
}

export function formatPostDate(dateStr: string, lang: LangCode): string {
	if (!dateStr) return '';
	const parts = dateStr.split('-').map(Number);
	if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
	const [year, monthIdx, day] = parts;
	const month = MONTHS[lang][monthIdx - 1];
	if (!month) return dateStr;
	if (lang === 'en') {
		return `${month} ${day}, ${year}`;
	}
	return `${day} ${month} ${year}`;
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
