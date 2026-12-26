export type TagId =
	| 'games'
	| 'ui'
	| 'pixel-art'
	| 'illustration'
	| 'fan-art'
	| 'software';

/** Colour names. Each one is a CSS variable in src/styles/index.css. */
export type Accent =
	| 'tech'
	| 'art'
	| 'software'
	| 'starfall'
	| 'yae-miko'
	| 'ctrl-zed'
	| 'twin-moons'
	| 'keep-track'
	| 'settee';

export interface Picture {
	/** A file name in public/works without size and extension, or a full https address. */
	src: string;
	width: number;
	height: number;
	alt: string;
	/** Only needed when the exported widths differ from the usual ones. */
	widths?: number[];
}

export interface GalleryItem extends Picture {
	/** Columns out of 4 on wide screens. */
	span: 1 | 2 | 4;
	/** Shape on wide screens, for example "584 / 580". Defaults to the picture's own shape. */
	ratio?: string;
	/** Shape on small screens. Defaults to the picture's own shape. */
	mobileRatio?: string;
	/** Shows the picture on a plain backing, no wider than this many pixels. */
	backing?: number;
}

export interface Fact {
	label: string;
	value: string;
}

export interface Work {
	slug: string;
	title: string;
	/** Short line under the title in the home page carousel. */
	label: string;
	year: number;
	tags: TagId[];
	accent: Accent;
	summary?: string;
	facts: Fact[];
	cover: Picture;
	/** Takes half the row in the works grid instead of a quarter. */
	wide: boolean;
	gallery: GalleryItem[];
	/** Place in the home page carousel. Leave out to keep it off the home page. */
	selected?: number;
}

export interface Experience {
	role: string;
	company: string;
	dates: string;
	accent: 'art' | 'software' | 'tech';
}
