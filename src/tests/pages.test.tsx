import {existsSync, readFileSync} from 'node:fs';
import {screen, waitFor} from '@testing-library/react';
import {describe, expect, it} from 'vitest';
import {works} from '../data/works';
import {allMeta, canonicalUrl} from '../lib/meta';
import {pictureWidths} from '../lib/picture';
import {renderPage} from './render';

const pages = allMeta(works);

describe('pages', () => {
	it.each(pages.map((page) => [page.path, page.title]))(
		'%s has its own title and one main heading',
		async (path, title) => {
			renderPage(path);
			await waitFor(() => expect(document.title).toBe(title));
			expect(screen.getAllByRole('heading', {level: 1})).toHaveLength(1);
		},
	);

	it.each(['/nothing-here', '/works/nothing-here'])(
		'%s says the page was not found',
		(path) => {
			renderPage(path);
			expect(
				screen.getByRole('heading', {name: 'Page not found'}),
			).toBeInTheDocument();
		},
	);

	it('are all listed in the sitemap', () => {
		const listed = readFileSync('public/sitemap.txt', 'utf8')
			.trim()
			.split(/\s+/);
		expect(listed).toEqual(pages.map(canonicalUrl));
	});

	it('have a share picture', () => {
		for (const {image} of pages)
			expect(existsSync(`public${image}`)).toBe(true);
	});

	it('only use pictures that exist, all with alt text', () => {
		for (const work of works)
			for (const picture of [work.cover, ...work.gallery]) {
				expect(picture.alt, picture.src).not.toBe('');
				for (const width of pictureWidths(picture))
					expect(
						existsSync(`public/works/${picture.src}-${width}.webp`),
						`${picture.src}-${width}`,
					).toBe(true);
			}
	});
});

describe('redirects from the old site', () => {
	const {redirects} = JSON.parse(readFileSync('vercel.json', 'utf8')) as {
		redirects: {source: string; destination: string}[];
	};
	it('lead to pages that exist', () => {
		const paths = pages.map((page) => page.path);
		for (const {destination} of redirects)
			expect(paths).toContain(destination.split('#')[0]);
	});
});
