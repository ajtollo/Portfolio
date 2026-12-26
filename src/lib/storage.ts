// Storage can be blocked by the browser. The site still works without it, it
// just forgets the choice after the visit.
export const readStorage = (key: string) => {
	try {
		return localStorage.getItem(key);
	} catch {
		return null;
	}
};

export const writeStorage = (key: string, value: string) => {
	try {
		localStorage.setItem(key, value);
	} catch {
		// Nothing to do.
	}
};
