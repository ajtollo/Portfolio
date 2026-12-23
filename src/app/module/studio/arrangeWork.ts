import type {Project} from '@/data/projects';

const SIDE_TILE_COUNT = 2;

/**
 * Splits projects into the work grid's slots: one large lead (the newest pinned
 * project), two side tiles (artwork first, since those slots are image-only), and the rest.
 */
export function arrangeWork(projects: Project[]) {
	const lead = projects.find((p) => p.pinned) ?? projects[0];
	const others = projects.filter((p) => p !== lead);
	const side = [
		...others.filter((p) => p.category === 'illustration'),
		...others.filter((p) => p.category !== 'illustration'),
	].slice(0, SIDE_TILE_COUNT);
	const rest = others.filter((p) => !side.includes(p));
	return {lead, side, rest};
}
