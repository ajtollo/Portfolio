import {SITE_URL} from '../data/links';
import type {Work} from '../data/types';

export interface PageMeta {
	path: string;
	title: string;
	description: string;
	image: string;
	noindex?: boolean;
}

const HOME_IMAGE = '/og/home.jpg';

export const homeMeta: PageMeta = {
	path: '/',
	title: 'Khesir | Software and art',
	description:
		"I'm AJ, Khesir online. I build software and games, and make game art assets and game UI designs for a living.",
	image: HOME_IMAGE,
};

export const worksMeta: PageMeta = {
	path: '/works',
	title: 'Works | Khesir',
	description: 'Games, art and software by AJ, known online as Khesir.',
	image: HOME_IMAGE,
};

export const privacyMeta: PageMeta = {
	path: '/privacy',
	title: 'Privacy | Khesir',
	description: 'What this site collects, and what you can do about it.',
	image: HOME_IMAGE,
};

export const termsMeta: PageMeta = {
	path: '/terms',
	title: 'Terms | Khesir',
	description:
		'The short version of how this site and the work on it can be used.',
	image: HOME_IMAGE,
};

export const privacySettingsMeta: PageMeta = {
	path: '/privacy-settings',
	title: 'Privacy settings | Khesir',
	description: 'Choose what this site can remember about your visit.',
	image: HOME_IMAGE,
};

export const notFoundMeta: PageMeta = {
	path: '/404',
	title: 'Page not found | Khesir',
	description: 'This page does not exist or has moved.',
	image: HOME_IMAGE,
	noindex: true,
};

export const workMeta = (work: Work): PageMeta => ({
	path: `/works/${work.slug}`,
	title: `${work.title} | Khesir`,
	description: work.summary ?? `${work.label} by AJ, known online as Khesir.`,
	image: work.cover.src.startsWith('https://')
		? work.cover.src
		: `/og/${work.slug}.jpg`,
});

export const allMeta = (works: Work[]) => [
	homeMeta,
	worksMeta,
	...works.map(workMeta),
	privacyMeta,
	termsMeta,
	privacySettingsMeta,
];

const absolute = (path: string) => new URL(path, SITE_URL).href;

/** The tags for one page: [attribute, name, content]. */
export const metaTags = (meta: PageMeta): [string, string, string][] => [
	['name', 'description', meta.description],
	['name', 'robots', meta.noindex ? 'noindex' : 'index, follow'],
	['property', 'og:type', 'website'],
	['property', 'og:site_name', 'Khesir'],
	['property', 'og:title', meta.title],
	['property', 'og:description', meta.description],
	['property', 'og:url', absolute(meta.path)],
	['property', 'og:image', absolute(meta.image)],
	['name', 'twitter:card', 'summary_large_image'],
	['name', 'twitter:title', meta.title],
	['name', 'twitter:description', meta.description],
	['name', 'twitter:image', absolute(meta.image)],
];

export const canonicalUrl = (meta: PageMeta) => absolute(meta.path);

const escape = (text: string) =>
	text
		.replace(/&/g, '&amp;')
		.replace(/"/g, '&quot;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;');

/** Used at build time so share previews work without JavaScript. */
export const metaHtml = (meta: PageMeta) =>
	[
		`<title>${escape(meta.title)}</title>`,
		meta.noindex
			? ''
			: `<link rel="canonical" href="${escape(canonicalUrl(meta))}" />`,
		...metaTags(meta).map(
			([attribute, name, content]) =>
				`<meta ${attribute}="${name}" content="${escape(content)}" />`,
		),
	]
		.filter(Boolean)
		.join('\n    ');
