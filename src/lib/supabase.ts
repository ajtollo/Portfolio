import type {
	Accent,
	Experience,
	Fact,
	GalleryItem,
	Picture,
	Work,
} from '../data/types';
import {isTagId} from '../data/tags';
import {SUPABASE_KEY, SUPABASE_URL} from './env';

// The site needs three small requests, so it talks to Supabase's REST API
// directly instead of loading the whole client library.
const request = (path: string, init: RequestInit = {}) =>
	fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
		...init,
		headers: {
			apikey: SUPABASE_KEY,
			'Content-Type': 'application/json',
		},
		signal: AbortSignal.timeout(8000),
	});

type Row = Record<string, unknown>;

const isRow = (value: unknown): value is Row =>
	typeof value === 'object' && value !== null && !Array.isArray(value);
const isText = (value: unknown): value is string =>
	typeof value === 'string' && value.trim() !== '';
const isSize = (value: unknown): value is number =>
	typeof value === 'number' && value > 0;

const WORK_ACCENTS: Accent[] = [
	'tech',
	'art',
	'software',
	'starfall',
	'yae-miko',
	'ctrl-zed',
	'twin-moons',
	'keep-track',
	'settee',
];
const accentOf = (value: unknown): Accent =>
	WORK_ACCENTS.find((accent) => accent === value) ?? 'tech';

/** Only pictures in this repo or on https addresses are allowed. */
const isPicture = (value: unknown): value is Picture & Row =>
	isRow(value) &&
	isText(value.src) &&
	/^(https:\/\/\S+|[a-z0-9-]+)$/.test(value.src) &&
	isSize(value.width) &&
	isSize(value.height) &&
	typeof value.alt === 'string';

const isGalleryItem = (value: unknown): value is GalleryItem & Row =>
	isPicture(value) && [1, 2, 4].includes(value.span as number);

const isFact = (value: unknown): value is Fact & Row =>
	isRow(value) && isText(value.label) && isText(value.value);

/** Turns a database row into a work, or null when something needed is missing. */
export const parseWork = (row: unknown): Work | null => {
	if (
		!isRow(row) ||
		!isText(row.slug) ||
		!isText(row.title) ||
		!isText(row.label) ||
		typeof row.year !== 'number' ||
		!isPicture(row.cover)
	)
		return null;
	const list = (value: unknown) => (Array.isArray(value) ? value : []);
	const work: Work = {
		slug: row.slug,
		title: row.title,
		label: row.label,
		year: row.year,
		tags: list(row.tags).filter(isTagId),
		accent: accentOf(row.accent),
		facts: list(row.facts).filter(isFact),
		cover: row.cover,
		wide: row.wide !== false,
		gallery: list(row.gallery).filter(isGalleryItem),
	};
	if (isText(row.summary)) work.summary = row.summary;
	if (typeof row.selected_position === 'number')
		work.selected = row.selected_position;
	return work;
};

export const parseExperience = (row: unknown): Experience | null => {
	if (
		!isRow(row) ||
		!isText(row.role) ||
		!isText(row.company) ||
		!isText(row.dates)
	)
		return null;
	const accent =
		row.accent === 'art' || row.accent === 'tech' ? row.accent : 'software';
	return {role: row.role, company: row.company, dates: row.dates, accent};
};

const readTable = async <T>(
	path: string,
	parse: (row: unknown) => T | null,
): Promise<T[]> => {
	const response = await request(path);
	if (!response.ok) throw new Error(`Supabase answered ${response.status}`);
	const rows: unknown = await response.json();
	if (!Array.isArray(rows)) throw new Error('Unexpected answer from Supabase');
	return rows
		.map(parse)
		.filter((item): item is Awaited<T> & T => item !== null);
};

export const fetchWorks = () =>
	readTable(
		'portfolio_works?select=slug,title,label,year,tags,accent,summary,facts,cover,wide,gallery,selected_position&order=position',
		parseWork,
	);

export const fetchExperience = () =>
	readTable(
		'portfolio_experience?select=role,company,dates,accent&order=position',
		parseExperience,
	);

export interface ContactMessage {
	name: string;
	email: string;
	message: string;
}

export const sendMessage = async (
	message: ContactMessage,
): Promise<'sent' | 'busy' | 'failed'> => {
	try {
		const response = await request('rpc/send_portfolio_message', {
			method: 'POST',
			body: JSON.stringify({
				p_name: message.name,
				p_email: message.email,
				p_message: message.message,
			}),
		});
		if (response.ok) return 'sent';
		return response.status === 429 ? 'busy' : 'failed';
	} catch {
		return 'failed';
	}
};
