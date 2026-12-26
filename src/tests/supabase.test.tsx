import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {works} from '../data/works';

const row = {
	slug: 'new-work',
	title: 'New work',
	label: 'Game',
	year: 2026,
	tags: ['games', 'unknown'],
	accent: 'tech',
	summary: null,
	facts: [{label: 'Role', value: 'Artist'}, {label: ''}],
	cover: {src: 'merlin', width: 900, height: 900, alt: 'Merlin'},
	wide: true,
	gallery: [{src: 'merlin', width: 900, height: 900, alt: 'Merlin', span: 3}],
	selected_position: null,
};

const answer = (body: unknown, status = 200) =>
	new Response(status === 204 ? null : JSON.stringify(body), {status});

/** Loads the site's code afresh with Supabase set up. */
const load = async () => {
	vi.resetModules();
	const {ContentProvider} = await import('../lib/content');
	const {routes} = await import('../routes');
	const {createMemoryRouter, RouterProvider} = await import('react-router-dom');
	return (path: string) =>
		render(
			<ContentProvider>
				<RouterProvider
					router={createMemoryRouter(routes, {initialEntries: [path]})}
				/>
			</ContentProvider>,
		);
};

const fetchMock = vi.fn<typeof fetch>();
beforeEach(() => {
	fetchMock.mockReset();
	vi.stubGlobal('fetch', fetchMock);
	vi.stubEnv('VITE_SUPABASE_URL', 'https://example.test');
	vi.stubEnv('VITE_SUPABASE_PUBLISHABLE_KEY', 'public-key');
});
afterEach(() => {
	vi.stubEnv('VITE_SUPABASE_URL', '');
	vi.stubEnv('VITE_SUPABASE_PUBLISHABLE_KEY', '');
});

describe('rows from Supabase', () => {
	it('drops parts it does not know', async () => {
		const {parseWork} = await import('../lib/supabase');
		expect(parseWork(row)).toMatchObject({
			slug: 'new-work',
			tags: ['games'],
			facts: [{label: 'Role', value: 'Artist'}],
			gallery: [],
		});
	});

	it.each([
		null,
		{...row, slug: ''},
		{...row, year: '2026'},
		{...row, cover: null},
		{...row, cover: {...row.cover, src: 'javascript:alert(1)'}},
	])('refuses a broken row', async (broken) => {
		const {parseWork} = await import('../lib/supabase');
		expect(parseWork(broken)).toBeNull();
	});
});

describe('content', () => {
	it('shows a work that is only in Supabase', async () => {
		fetchMock.mockImplementation(async (url) =>
			answer(String(url).includes('portfolio_works') ? [row] : []),
		);
		const renderPage = await load();
		renderPage('/works/new-work');
		expect(screen.queryByText('Page not found')).toBeNull();
		expect(
			await screen.findByRole('heading', {name: 'New work'}),
		).toBeInTheDocument();
	});

	it('keeps the built-in copy when Supabase is down', async () => {
		fetchMock.mockRejectedValue(new TypeError('offline'));
		const renderPage = await load();
		const {container} = renderPage('/works');
		await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
		await new Promise((resolve) => setTimeout(resolve, 20));
		expect(container.querySelectorAll('[data-slug]')).toHaveLength(
			works.length,
		);
	});
});

describe('contact form', () => {
	const fill = (label: string, value: string) =>
		fireEvent.change(screen.getByLabelText(label), {target: {value}});
	const messages = () =>
		fetchMock.mock.calls.filter(([url]) => String(url).includes('/rpc/'));

	const open = async (status: number) => {
		fetchMock.mockImplementation(async (url) =>
			String(url).includes('/rpc/') ? answer(null, status) : answer([]),
		);
		const renderPage = await load();
		renderPage('/');
		fill('Name', 'Sam');
		fill('Email', 'sam@example.test');
		fill('Message', 'Hello');
	};
	const send = () =>
		fireEvent.click(screen.getByRole('button', {name: 'Send message'}));

	it('sends the message', async () => {
		await open(204);
		send();
		expect(
			await screen.findByText('Thanks, your message was sent.'),
		).toBeInTheDocument();
		expect(JSON.parse(String(messages()[0][1]?.body))).toEqual({
			p_name: 'Sam',
			p_email: 'sam@example.test',
			p_message: 'Hello',
		});
		expect(screen.getByLabelText('Message')).toHaveValue('');
	});

	it.each([
		[429, /Too many messages/],
		[500, /That didn’t send/],
	])('keeps the text after error %i', async (status, text) => {
		await open(status);
		send();
		expect(await screen.findByText(text)).toBeInTheDocument();
		expect(screen.getByLabelText('Message')).toHaveValue('Hello');
	});

	it('does not send what a bot filled in', async () => {
		await open(204);
		fill('Website', 'https://spam.test');
		send();
		await screen.findByText('Thanks, your message was sent.');
		expect(messages()).toHaveLength(0);
	});

	it('is hidden when Supabase is not set up', async () => {
		vi.stubEnv('VITE_SUPABASE_URL', '');
		const renderPage = await load();
		renderPage('/');
		expect(screen.queryByLabelText('Message')).toBeNull();
	});
});
