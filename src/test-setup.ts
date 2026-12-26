import '@testing-library/jest-dom/vitest';
import {cleanup} from '@testing-library/react';
import {afterEach, vi} from 'vitest';

// Browser features that jsdom does not have.
class FakeResizeObserver {
	observe() {}
	unobserve() {}
	disconnect() {}
}
vi.stubGlobal('ResizeObserver', FakeResizeObserver);
/** Everything counts as on screen. */
class FakeIntersectionObserver extends FakeResizeObserver {
	constructor(
		private callback: (entries: {isIntersecting: boolean}[]) => void,
	) {
		super();
	}
	observe() {
		this.callback([{isIntersecting: true}]);
	}
}
vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);
window.scrollTo = () => {};
Element.prototype.scrollIntoView = () => {};
window.matchMedia = (query) =>
	({
		matches: false,
		media: query,
		addEventListener() {},
		removeEventListener() {},
	}) as unknown as MediaQueryList;

// Tests never talk to the live database, whatever .env.local says.
vi.stubEnv('VITE_SUPABASE_URL', '');
vi.stubEnv('VITE_SUPABASE_PUBLISHABLE_KEY', '');
vi.stubEnv('VITE_RESUME_URL', '');

afterEach(() => {
	cleanup();
	localStorage.clear();
});
