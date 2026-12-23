import {fireEvent, render, screen} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import {describe, expect, it} from 'vitest';
import {getProjects} from '@/data/projects';
import StudioPage from '../StudioPage';
import {arrangeWork} from '../arrangeWork';

function renderPage() {
	render(
		<MemoryRouter>
			<StudioPage />
		</MemoryRouter>,
	);
}

const workLinks = () =>
	screen.getAllByRole('link').filter((a) => a.getAttribute('href')?.startsWith('/work/view/'));

describe('StudioPage', () => {
	it('links every published project once', () => {
		renderPage();
		expect(workLinks()).toHaveLength(getProjects().length);
	});

	it('filters work by category', () => {
		renderPage();
		fireEvent.click(screen.getByRole('button', {name: 'Artwork'}));
		const artwork = getProjects().filter((p) => p.category === 'illustration');
		expect(workLinks()).toHaveLength(artwork.length);
	});

	it('opens the contact dialog', () => {
		renderPage();
		fireEvent.click(screen.getByRole('button', {name: /get in touch/i}));
		expect(screen.getByRole('dialog')).toBeInTheDocument();
	});
});

describe('arrangeWork', () => {
	it('returns empty slots when there are no projects', () => {
		expect(arrangeWork([])).toEqual({lead: undefined, side: [], rest: []});
	});
});
