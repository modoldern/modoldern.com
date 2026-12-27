export type LangCode = 'az' | 'en' | 'ka';

export type SectionId = 'cv' | 'projects' | 'contact' | 'faq' | 'games';

export type ThemeMode = 'light' | 'dark';

export interface UiLabels {
	desk: string;
	mb: string;
	welcome: string;
	cv: string;
	projects: string;
	contact: string;
	faq: string;
	games: string;
}

export type CvData = Record<string, string>;

export interface ProjectItem {
	label: string;
	value: string;
	display: string;
}

export type ProjectsData = Record<string, ProjectItem>;

export interface ContactItem {
	type: 'email' | 'phone' | 'link' | string;
	label: string;
	value: string;
	display: string;
	icon?: string;
}

export type ContactData = Record<string, ContactItem>;

export interface FaqItem {
	sual: string;
	cavab: string;
}

export interface SiteBundle {
	lang: LangCode;
	ui: UiLabels;
	cv: CvData;
	projects: ProjectsData;
	contact: ContactData;
	faq: FaqItem[];
}
