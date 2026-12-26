import {useSyncExternalStore} from 'react';
import {readStorage, writeStorage} from './storage';

export type Theme = 'dark' | 'light';

// The script in index.html reads the same key before the first paint.
export const THEME_KEY = 'khesir-theme';

const listeners = new Set<() => void>();
const lightQuery = () => window.matchMedia('(prefers-color-scheme: light)');

const savedTheme = (): Theme | null => {
	const value = readStorage(THEME_KEY);
	return value === 'dark' || value === 'light' ? value : null;
};

const resolveTheme = (): Theme =>
	savedTheme() ?? (lightQuery().matches ? 'light' : 'dark');

const apply = (theme: Theme) => {
	document.documentElement.dataset.theme = theme;
	document
		.querySelector('meta[name="theme-color"]')
		?.setAttribute('content', theme === 'light' ? '#f5f5f4' : '#121314');
	listeners.forEach((listener) => listener());
};

export const setTheme = (theme: Theme) => {
	writeStorage(THEME_KEY, theme);
	apply(theme);
};

/** Follows the system until the visitor picks a theme. */
export const startTheme = () => {
	apply(resolveTheme());
	const query = lightQuery();
	const onChange = () => apply(resolveTheme());
	query.addEventListener('change', onChange);
	return () => query.removeEventListener('change', onChange);
};

const subscribe = (listener: () => void) => {
	listeners.add(listener);
	return () => listeners.delete(listener);
};

const currentTheme = (): Theme =>
	document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

export const useTheme = () => useSyncExternalStore(subscribe, currentTheme);
