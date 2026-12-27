import {fireEvent, screen, waitFor, within} from '@testing-library/react';
import {afterEach, describe, expect, it, vi} from 'vitest';
import {EMAIL} from '../data/links';
import {renderPage} from './render';

afterEach(() => vi.restoreAllMocks());

const menuLink = (name: string) =>
	within(screen.getByRole('navigation', {name: 'Main'})).getByRole('link', {
		name,
	});

describe('menu links to a section', () => {
	it.each([
		['/', 'Contact', 'contact'],
		['/', 'Experience', 'experience'],
		['/works', 'Experience', 'experience'],
		['/privacy', 'Contact', 'contact'],
	])('glide from %s to %s', async (path, name, id) => {
		const scrolls: [string, string][] = [];
		vi.spyOn(Element.prototype, 'scrollIntoView').mockImplementation(function (
			this: Element,
		) {
			scrolls.push([this.id, document.documentElement.style.scrollBehavior]);
		});
		renderPage(path);
		fireEvent.click(menuLink(name));
		await waitFor(() => expect(scrolls).toEqual([[id, 'smooth']]));
		expect(document.getElementById(id)).toHaveFocus();
		expect(document.documentElement.style.scrollBehavior).toBe('');
	});
});

describe('copy email', () => {
	const setClipboard = (writeText: () => Promise<void>) =>
		Object.defineProperty(navigator, 'clipboard', {
			value: {writeText},
			configurable: true,
		});

	it('copies the address', async () => {
		const writeText = vi.fn(async () => {});
		setClipboard(writeText);
		renderPage('/');
		fireEvent.click(screen.getByRole('button', {name: 'Copy email'}));
		expect(
			await screen.findByRole('button', {name: 'Copied'}),
		).toBeInTheDocument();
		expect(writeText).toHaveBeenCalledWith(EMAIL);
	});

	it('says so when copying is blocked', async () => {
		setClipboard(async () => {
			throw new Error('blocked');
		});
		renderPage('/');
		fireEvent.click(screen.getByRole('button', {name: 'Copy email'}));
		expect(
			await screen.findByRole('button', {name: 'Couldn’t copy'}),
		).toBeInTheDocument();
	});
});
