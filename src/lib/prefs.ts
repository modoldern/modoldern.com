import type { LangCode, SectionId, ThemeMode } from './types';

const VALID_LANGS: LangCode[] = ['az', 'en', 'ka'];
const VALID_SECTIONS: SectionId[] = ['cv', 'projects', 'contact', 'faq', 'games'];

function readStorage(key: string): string | null {
	try {
		return localStorage.getItem(key);
	} catch {
		return null;
	}
}

function writeStorage(key: string, value: string): void {
	try {
		localStorage.setItem(key, value);
	} catch {
		return;
	}
}

export function loadSavedLang(): LangCode {
	const value = readStorage('lang') as LangCode | null;
	return value && VALID_LANGS.includes(value) ? value : 'az';
}

export function saveLang(lang: LangCode): void {
	writeStorage('lang', lang);
}

export function loadSavedSection(): SectionId {
	const value = readStorage('activeSection') as SectionId | null;
	return value && VALID_SECTIONS.includes(value) ? value : 'cv';
}

export function saveSection(section: SectionId): void {
	writeStorage('activeSection', section);
}

export function loadSavedTheme(): ThemeMode {
	const value = readStorage('theme');
	return value === 'dark' ? 'dark' : 'light';
}

export function saveTheme(theme: ThemeMode): void {
	writeStorage('theme', theme);
}
