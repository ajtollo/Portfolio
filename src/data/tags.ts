import type {Accent, TagId, Work} from './types';

export const TAGS: {id: TagId; name: string; accent: Accent}[] = [
	{id: 'games', name: 'Games', accent: 'tech'},
	{id: 'ui', name: 'UI', accent: 'tech'},
	{id: 'pixel-art', name: 'Pixel art', accent: 'art'},
	{id: 'illustration', name: 'Illustration', accent: 'art'},
	{id: 'fan-art', name: 'Fan art', accent: 'art'},
	{id: 'software', name: 'Software', accent: 'software'},
];

export const isTagId = (value: unknown): value is TagId =>
	TAGS.some((tag) => tag.id === value);

export const tagById = (id: TagId) => TAGS.find((tag) => tag.id === id)!;

/** An unknown or missing tag shows everything. */
export const filterWorks = (works: Work[], tag: string | null) =>
	isTagId(tag) ? works.filter((work) => work.tags.includes(tag)) : works;
