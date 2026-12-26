import {fireEvent, screen, waitFor} from '@testing-library/react';
import {beforeEach, describe, expect, it, vi} from 'vitest';

const inject = vi.fn();
vi.mock('@vercel/analytics', () => ({inject}));

const KEY = 'khesir-consent';
const EVENT = {type: 'pageview', url: 'https://www.khesir.com/'};

/** Loads the site's code afresh, like a new visit. */
const visit = async (path: string) => {
	vi.resetModules();
	const consent = await import('../lib/consent');
	const {renderPage} = await import('./render');
	await consent.startAnalytics();
	renderPage(path);
	return consent;
};
const settle = () => new Promise((resolve) => setTimeout(resolve, 20));
const bar = () => screen.queryByRole('region', {name: 'Analytics choice'});
const press = (name: string) =>
	fireEvent.click(screen.getByRole('button', {name}));

beforeEach(() => inject.mockClear());

describe('analytics consent', () => {
	it('loads nothing before a choice', async () => {
		await visit('/');
		await settle();
		expect(bar()).toBeInTheDocument();
		expect(inject).not.toHaveBeenCalled();
	});

	it('loads after Accept, and on later visits', async () => {
		await visit('/');
		press('Accept');
		await waitFor(() => expect(inject).toHaveBeenCalledTimes(1));
		expect(localStorage.getItem(KEY)).toBe('on');
		expect(bar()).toBeNull();
		await visit('/');
		expect(inject).toHaveBeenCalledTimes(2);
	});

	it('stays off after Decline, and on later visits', async () => {
		await visit('/');
		press('Decline');
		expect(localStorage.getItem(KEY)).toBe('off');
		expect(bar()).toBeNull();
		await visit('/');
		await settle();
		expect(bar()).toBeNull();
		expect(inject).not.toHaveBeenCalled();
	});

	it('changes only when the settings page is saved', async () => {
		await visit('/privacy-settings');
		const toggle = screen.getByRole('switch', {name: 'Analytics'});
		expect(toggle).not.toBeChecked();
		fireEvent.click(toggle);
		await settle();
		expect(inject).not.toHaveBeenCalled();
		press('Save choices');
		await waitFor(() => expect(inject).toHaveBeenCalledTimes(1));
		expect(screen.getByText('Saved. Analytics is on.')).toBeInTheDocument();
	});

	it('drops every event once it is turned off again', async () => {
		localStorage.setItem(KEY, 'on');
		await visit('/privacy-settings');
		const {beforeSend} = inject.mock.calls[0][0];
		expect(beforeSend(EVENT)).toEqual(EVENT);
		expect(screen.getByRole('switch', {name: 'Analytics'})).toBeChecked();
		press('Decline all');
		expect(beforeSend(EVENT)).toBeNull();
		expect(localStorage.getItem(KEY)).toBe('off');
	});
});
