import { sortPosts } from './blog';
import type {
	BlogPost,
	ContactData,
	CvData,
	FaqItem,
	LangCode,
	ProjectsData,
	SiteBundle,
	UiLabels
} from './types';

const cache = new Map<LangCode, SiteBundle>();

async function fetchJson<T>(url: string): Promise<T> {
	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(`Failed to load ${url}`);
	}
	return (await response.json()) as T;
}

export async function loadSiteBundle(lang: LangCode): Promise<SiteBundle> {
	const cached = cache.get(lang);
	if (cached) return cached;

	const [ui, cv, projects, contact, faq, blog] = await Promise.all([
		fetchJson<UiLabels>(`/lang/${lang}.json`),
		fetchJson<CvData>(`/json/${lang}/cv.json`),
		fetchJson<ProjectsData>(`/json/${lang}/projects.json`),
		fetchJson<ContactData>(`/json/${lang}/contact.json`),
		fetchJson<FaqItem[]>(`/json/${lang}/faq.json`),
		fetchJson<BlogPost[]>(`/json/${lang}/blog.json`)
	]);

	const bundle: SiteBundle = { lang, ui, cv, projects, contact, faq, blog: sortPosts(blog) };
	cache.set(lang, bundle);
	return bundle;
}
