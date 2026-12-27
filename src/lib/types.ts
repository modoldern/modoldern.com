export type LangCode = 'az' | 'en' | 'ka';

export type SectionId = 'cv' | 'projects' | 'contact' | 'faq' | 'blog';

export type ThemeMode = 'light' | 'dark';

export interface UiLabels {
	welcome: string;
	cv: string;
	projects: string;
	contact: string;
	faq: string;
	blog: string;
	visit: string;
	readHint: string;
	fold: string;
	light: string;
	dark: string;
	cover: string;
	newPost: string;
	edit: string;
	delete: string;
	confirmDelete: string;
	save: string;
	publish: string;
	cancel: string;
	back: string;
	readMore: string;
	date: string;
	title: string;
	body: string;
	image: string;
	imageUrlPlaceholder: string;
	uploadImage: string;
	removeImage: string;
	emptyBlog: string;
	exportJson: string;
	titlePlaceholder: string;
	bodyPlaceholder: string;
	imageError: string;
	validationError: string;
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

export interface BlogPost {
	id: string;
	date: string;
	title: string;
	body: string;
	image?: string;
}

export interface SiteBundle {
	lang: LangCode;
	ui: UiLabels;
	cv: CvData;
	projects: ProjectsData;
	contact: ContactData;
	faq: FaqItem[];
}
