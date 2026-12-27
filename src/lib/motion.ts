import {useEffect, useRef, useState, useSyncExternalStore} from 'react';

const query = () => window.matchMedia('(prefers-reduced-motion: reduce)');

export const prefersReducedMotion = () => query().matches;

const subscribe = (listener: () => void) => {
	const media = query();
	media.addEventListener('change', listener);
	return () => media.removeEventListener('change', listener);
};

export const useReducedMotion = () =>
	useSyncExternalStore(subscribe, prefersReducedMotion);

/**
 * The router scrolls to a link's section by itself, in one jump. This makes
 * that one scroll smooth. The reduced motion styles still win over it.
 */
export const glideNextScroll = () => {
	document.documentElement.style.scrollBehavior = 'smooth';
};

export const endGlide = () => {
	document.documentElement.style.scrollBehavior = '';
};

/** Turns true once the element has scrolled into view, and stays true. */
export const useSeen = <T extends Element>() => {
	const ref = useRef<T>(null);
	const [seen, setSeen] = useState(false);
	useEffect(() => {
		const element = ref.current;
		if (!element || seen) return;
		const observer = new IntersectionObserver(
			([entry]) => entry.isIntersecting && setSeen(true),
			{rootMargin: '0px 0px -6% 0px'},
		);
		observer.observe(element);
		return () => observer.disconnect();
	}, [seen]);
	return [ref, seen] as const;
};
