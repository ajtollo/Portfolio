import {fireEvent, screen, waitFor, within} from '@testing-library/react';
import {describe, expect, it} from 'vitest';
import {filterWorks, TAGS} from '../data/tags';
import {works} from '../data/works';
import {renderPage} from './render';

const shownTitles = (container: HTMLElement) =>
	[...container.querySelectorAll('[data-slug] h2')].map(
		(title) => title.textContent,
	);

describe('filterWorks', () => {
	it.each(TAGS.map((tag) => tag.id))('keeps only works tagged %s', (tag) => {
		const shown = filterWorks(works, tag);
		expect(shown.length).toBeGreaterThan(0);
		expect(shown).toEqual(works.filter((work) => work.tags.includes(tag)));
	});

	it.each([null, '', 'nonsense'])('shows everything for %j', (tag) => {
		expect(filterWorks(works, tag)).toEqual(works);
	});
});

describe('works page', () => {
	it('starts from the tag in the address', () => {
		const {container} = renderPage('/works?tag=software');
		expect(shownTitles(container)).toEqual(
			filterWorks(works, 'software').map((work) => work.title),
		);
		const filters = screen.getByRole('navigation', {
			name: 'Filter works by tag',
		});
		expect(
			within(filters).getByRole('link', {current: true}),
		).toHaveTextContent('Software');
	});

	it('puts the chosen tag in the address and takes it out again', async () => {
		const {container, router} = renderPage('/works');
		expect(shownTitles(container)).toHaveLength(works.length);
		const filters = within(
			screen.getByRole('navigation', {name: 'Filter works by tag'}),
		);
		fireEvent.click(filters.getByRole('link', {name: /^Games/}));
		await waitFor(() =>
			expect(router.state.location.search).toBe('?tag=games'),
		);
		expect(shownTitles(container)).toEqual(
			filterWorks(works, 'games').map((work) => work.title),
		);
		fireEvent.click(filters.getByRole('link', {name: /^All/}));
		await waitFor(() => expect(router.state.location.search).toBe(''));
		expect(shownTitles(container)).toHaveLength(works.length);
	});
});
