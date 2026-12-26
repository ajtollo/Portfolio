import type {Fact, GalleryItem, Picture, Work} from './types';

// Shown as is when Supabase is not set up or cannot be reached, so keep it in
// step with the portfolio_works table.

const ART_TOOLS: Fact = {
	label: 'Tools',
	value: 'Aseprite, Photoshop, Clip Studio Paint',
};

const screen = (
	src: string,
	alt: string,
	span: GalleryItem['span'] = 2,
): GalleryItem => ({src, alt, span, width: 1440, height: 810});

/** One picture across the whole row. */
const single = (picture: Picture): GalleryItem[] => [{...picture, span: 4}];

/** One picture on a plain backing. */
const framed = (picture: Picture, backing: number): GalleryItem[] => [
	{...picture, span: 4, backing},
];

const yaeMiko: Picture = {
	src: 'yae-miko',
	width: 1280,
	height: 1280,
	alt: 'Pixel art portrait of Yae Miko with long pink hair and gold ear ornaments',
};
const ayaka: Picture = {
	src: 'ayaka',
	width: 1600,
	height: 1600,
	widths: [480, 1600],
	alt: 'Pixel art of Ayaka in a blue dress, circled by swirls of water and ice',
};
const ctrlZed: Picture = {
	src: 'ctrl-zed',
	width: 826,
	height: 464,
	alt: 'Ctrl + Zed base screen with resource counters, a domed city and team buttons',
};
const twinMoons: Picture = {
	src: 'twin-moons',
	width: 1920,
	height: 1080,
	alt: 'Pixel art night sky with two moons above glowing clouds and dark pine trees',
};
const settee: Picture = {
	src: 'settee',
	width: 1213,
	height: 862,
	alt: 'Illustration of a girl in a maid outfit resting on a brown leather settee in the sun',
};
const keepTrack: Picture = {
	src: 'keep-track',
	width: 1882,
	height: 990,
	alt: 'Keep Track website home page with its headline and feature cards',
};
const noelle: Picture = {
	src: 'noelle',
	width: 1500,
	height: 1500,
	alt: 'Pixel art of Noelle in armour and a maid dress beside a tall sword',
};
const merlin: Picture = {
	src: 'merlin',
	width: 900,
	height: 900,
	alt: 'Pixel art of Merlin, a mascot in a purple coat, with a small round companion',
};
const ariConnect: Picture = {
	src: 'ari-connect',
	width: 1684,
	height: 956,
	alt: 'Ari-Connect website home page about chatting across Discord servers',
};
const samahan: Picture = {
	src: 'samahan',
	width: 1602,
	height: 958,
	alt: 'SAMAHAN Systems and Development website home page with a team photo and mascot',
};

export const works: Work[] = [
	{
		slug: 'starfall-drift',
		title: 'Starfall: Drift',
		label: 'Game UI concept',
		year: 2026,
		tags: ['games', 'ui'],
		accent: 'starfall',
		facts: [
			{label: 'Type', value: 'Game UI concept'},
			{label: 'When', value: '2026'},
			{label: 'Tools', value: 'Figma'},
		],
		cover: {
			src: 'starfall-cover',
			width: 1920,
			height: 1080,
			alt: 'Starfall: Drift main menu with an armoured figure facing a ringed planet',
		},
		wide: true,
		selected: 1,
		gallery: [
			screen(
				'starfall-menu',
				'Main menu with an armoured figure looking out at a ringed planet',
				4,
			),
			screen(
				'starfall-hud',
				'In-game view with health, ammo, a map and the current objective',
			),
			screen(
				'starfall-loadout',
				'Loadout screen with equipped gear and an inventory grid',
			),
			screen(
				'starfall-hub',
				'Hub screen with tiles around a star map in the centre',
			),
			screen(
				'starfall-gear',
				'Gear detail screen comparing the stats of a chest rig',
			),
		],
	},
	{
		slug: 'emberglade',
		title: 'Emberglade',
		label: 'Game UI concept',
		year: 2026,
		tags: ['games', 'ui'],
		accent: 'tech',
		facts: [
			{label: 'Type', value: 'Game UI concept'},
			{label: 'When', value: '2026'},
			{label: 'Screens', value: 'Desktop and mobile'},
			{label: 'Tools', value: 'Figma'},
		],
		cover: {
			src: 'emberglade-cover',
			width: 1920,
			height: 1080,
			alt: 'Emberglade hero screen for the mage Noct, with stats, skills and equipment',
		},
		wide: true,
		gallery: [
			screen(
				'emberglade-hero',
				'Hero detail screen for Noct with stats, skills and equipment',
				4,
			),
			screen(
				'emberglade-banner',
				'Summon banner screen featuring Noct, with other banners on the right',
			),
			screen(
				'emberglade-results',
				'Summon results screen with ten hero and item cards',
			),
			{
				...screen(
					'emberglade-map',
					'Stage map drawn like parchment, with a path through a forest',
				),
				ratio: '584 / 580',
			},
			{
				src: 'emberglade-mobile-home',
				width: 700,
				height: 1515,
				span: 1,
				ratio: '268 / 580',
				alt: 'Mobile home screen with an archer hero and the main menu',
			},
			{
				src: 'emberglade-mobile-victory',
				width: 700,
				height: 1515,
				span: 1,
				ratio: '268 / 580',
				alt: 'Mobile victory screen with stars, hero progress and rewards',
			},
		],
	},
	{
		slug: 'yae-miko',
		title: 'Yae Miko',
		label: 'Pixel art, Genshin fan art',
		year: 2026,
		tags: ['pixel-art', 'fan-art'],
		accent: 'yae-miko',
		facts: [
			{label: 'Type', value: 'Pixel art'},
			{label: 'When', value: '2026'},
			{label: 'Character from', value: 'Genshin Impact'},
			ART_TOOLS,
		],
		cover: yaeMiko,
		wide: false,
		selected: 2,
		gallery: framed(yaeMiko, 664),
	},
	{
		slug: 'ayaka',
		title: 'Ayaka',
		label: 'Pixel art, Genshin fan art',
		year: 2026,
		tags: ['pixel-art', 'fan-art'],
		accent: 'art',
		facts: [
			{label: 'Type', value: 'Pixel art'},
			{label: 'When', value: '2026'},
			{label: 'Character from', value: 'Genshin Impact'},
			ART_TOOLS,
		],
		cover: ayaka,
		wide: false,
		gallery: framed(ayaka, 664),
	},
	{
		slug: 'ctrl-zed',
		title: 'Ctrl + Zed',
		label: 'Top-down action RPG in Unity',
		year: 2025,
		tags: ['games', 'software'],
		accent: 'ctrl-zed',
		facts: [
			{label: 'Type', value: 'Top-down action RPG'},
			{label: 'When', value: '2025'},
			{label: 'Engine', value: 'Unity'},
		],
		cover: ctrlZed,
		wide: true,
		selected: 3,
		// The only copy is 826 px wide, so it is framed rather than stretched.
		gallery: framed(ctrlZed, 826),
	},
	{
		slug: 'twin-moons',
		title: 'Twin Moons',
		label: 'Pixel art',
		year: 2025,
		tags: ['pixel-art'],
		accent: 'twin-moons',
		facts: [
			{label: 'Type', value: 'Pixel art'},
			{label: 'When', value: '2025'},
			ART_TOOLS,
		],
		cover: twinMoons,
		wide: true,
		selected: 4,
		gallery: single(twinMoons),
	},
	{
		slug: 'sunday-on-the-settee',
		title: 'Sunday on the Settee',
		label: 'Illustration',
		year: 2025,
		tags: ['illustration'],
		accent: 'settee',
		facts: [
			{label: 'Type', value: 'Illustration'},
			{label: 'When', value: '2025'},
			{label: 'Tools', value: 'Photoshop'},
		],
		cover: settee,
		wide: true,
		selected: 6,
		gallery: single(settee),
	},
	{
		slug: 'keep-track',
		title: 'Keep Track',
		label: 'Personal finance app, full-stack',
		year: 2026,
		tags: ['software'],
		accent: 'keep-track',
		summary:
			'One app for accounts, spending, budgets, debts and savings goals.',
		facts: [
			{label: 'Role', value: 'Full-stack developer'},
			{label: 'When', value: '2026'},
			{label: 'Type', value: 'Personal project'},
			{label: 'Tools', value: 'React, NestJS, Flutter, MongoDB, Docker'},
		],
		cover: keepTrack,
		wide: true,
		selected: 5,
		gallery: single(keepTrack),
	},
	{
		slug: 'noelle',
		title: 'Noelle',
		label: 'Pixel art, Genshin fan art',
		year: 2026,
		tags: ['pixel-art', 'fan-art'],
		accent: 'art',
		facts: [
			{label: 'Type', value: 'Pixel art'},
			{label: 'When', value: '2026'},
			{label: 'Character from', value: 'Genshin Impact'},
			ART_TOOLS,
		],
		cover: noelle,
		wide: false,
		gallery: framed(noelle, 664),
	},
	{
		slug: 'merlin',
		title: 'Merlin',
		label: 'Mascot pixel art',
		year: 2026,
		tags: ['pixel-art'],
		accent: 'art',
		facts: [
			{label: 'Type', value: 'Mascot pixel art'},
			{label: 'Made for', value: 'ACCESS'},
			{label: 'When', value: '2026'},
			ART_TOOLS,
		],
		cover: merlin,
		wide: false,
		gallery: framed(merlin, 664),
	},
	{
		slug: 'ari-connect',
		title: 'Ari-Connect',
		label: 'Discord bot',
		year: 2024,
		tags: ['software'],
		accent: 'software',
		summary:
			'A Discord bot that lets people chat across servers in real time through shared lobbies.',
		facts: [
			{label: 'Role', value: 'Full-stack developer'},
			{label: 'When', value: '2024'},
			{label: 'Type', value: 'Discord bot'},
			{label: 'Tools', value: 'Python, MongoDB, React, NestJS'},
		],
		cover: ariConnect,
		wide: true,
		gallery: single(ariConnect),
	},
	{
		slug: 'samahan-systems',
		title: 'SAMAHAN Systems website',
		label: 'Website CMS',
		year: 2025,
		tags: ['software'],
		accent: 'software',
		summary: 'The content management system behind an official website.',
		facts: [
			{label: 'Role', value: 'Backend lead'},
			{label: 'Made for', value: 'SAMAHAN Systems Development'},
			{label: 'When', value: '2025'},
			{label: 'Tools', value: 'NestJS, Next.js, Docker, MinIO, Nginx, Drizzle'},
		],
		cover: samahan,
		wide: true,
		gallery: single(samahan),
	},
];

export const selectedWorks = (all: Work[]) =>
	all
		.filter((work) => work.selected !== undefined)
		.sort((a, b) => a.selected! - b.selected!);

/** The work after this one; the last leads back to the first. */
export const nextWork = (all: Work[], slug: string) =>
	all[(all.findIndex((work) => work.slug === slug) + 1) % all.length];
