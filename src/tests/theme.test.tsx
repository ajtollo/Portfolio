import {readFileSync} from 'node:fs';
import {fireEvent, screen} from '@testing-library/react';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {setTheme, startTheme, THEME_KEY} from '../lib/theme';
import {renderPage} from './render';

const html = document.documentElement;
let systemLight = false;
let tellSystemChanged = () => {};
let stop = () => {};

beforeEach(() => {
	systemLight = false;
	vi.spyOn(window, 'matchMedia').mockImplementation(
		(query) =>
			({
				get matches() {
					return query.includes('light') && systemLight;
				},
				addEventListener: (_: string, listener: () => void) =>
					(tellSystemChanged = listener),
				removeEventListener() {},
			}) as unknown as MediaQueryList,
	);
});
afterEach(() => {
	stop();
	vi.restoreAllMocks();
	delete html.dataset.theme;
});

describe('theme', () => {
	it('follows the system until a choice is made', () => {
		systemLight = true;
		stop = startTheme();
		expect(html.dataset.theme).toBe('light');
		systemLight = false;
		tellSystemChanged();
		expect(html.dataset.theme).toBe('dark');
		expect(localStorage.getItem(THEME_KEY)).toBeNull();
	});

	it('remembers the choice on the next visit, whatever the system says', () => {
		stop = startTheme();
		setTheme('light');
		delete html.dataset.theme;
		stop = startTheme();
		expect(html.dataset.theme).toBe('light');
		tellSystemChanged();
		expect(html.dataset.theme).toBe('light');
	});

	it('is saved by the switch on the page', () => {
		stop = startTheme();
		renderPage('/terms');
		const [button] = screen.getAllByRole('button', {name: 'Light'});
		fireEvent.click(button);
		expect(html.dataset.theme).toBe('light');
		expect(localStorage.getItem(THEME_KEY)).toBe('light');
		expect(button).toHaveAttribute('aria-pressed', 'true');
	});

	it('is set before the first paint from the same saved value', () => {
		const page = readFileSync('index.html', 'utf8');
		document.head.innerHTML = '<meta name="theme-color" content="" />';
		const script = /<script>([\s\S]*?)<\/script>/.exec(page)![1];
		localStorage.setItem(THEME_KEY, 'light');
		new Function(script)();
		expect(html.dataset.theme).toBe('light');
		localStorage.clear();
		new Function(script)();
		expect(html.dataset.theme).toBe('dark');
	});
});
