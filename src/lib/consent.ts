import {useSyncExternalStore} from 'react';
import {readStorage, writeStorage} from './storage';

export const CONSENT_KEY = 'khesir-consent';

/** null means the visitor has not chosen yet, which counts as no. */
export type AnalyticsChoice = 'on' | 'off' | null;

const parse = (value: string | null): AnalyticsChoice =>
	value === 'on' || value === 'off' ? value : null;

let choice = parse(readStorage(CONSENT_KEY));
let started = false;
const listeners = new Set<() => void>();

export const getAnalyticsChoice = () => choice;

/** Loads Vercel Analytics, but only once the visitor has said yes. */
export const startAnalytics = async () => {
	if (choice !== 'on' || started) return;
	started = true;
	const {inject} = await import('@vercel/analytics');
	if (choice !== 'on') {
		started = false;
		return;
	}
	inject({
		// The script cannot be unloaded, so a later "no" drops every event.
		beforeSend: (event) => (choice === 'on' ? event : null),
	});
};

export const setAnalyticsChoice = (next: 'on' | 'off') => {
	choice = next;
	writeStorage(CONSENT_KEY, next);
	listeners.forEach((listener) => listener());
	void startAnalytics();
};

const subscribe = (listener: () => void) => {
	const onStorage = (event: StorageEvent) => {
		if (event.key !== CONSENT_KEY) return;
		choice = parse(event.newValue);
		listener();
	};
	listeners.add(listener);
	window.addEventListener('storage', onStorage);
	return () => {
		listeners.delete(listener);
		window.removeEventListener('storage', onStorage);
	};
};

export const useAnalyticsChoice = () =>
	useSyncExternalStore(subscribe, getAnalyticsChoice);
