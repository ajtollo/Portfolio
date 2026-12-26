export const wrap = (index: number, count: number) =>
	((index % count) + count) % count;

/** Signed distance from the current slide, going the short way round. */
export const slideOffset = (index: number, current: number, count: number) => {
	const forward = wrap(index - current, count);
	return forward > count / 2 ? forward - count : forward;
};

export interface Slide {
	width: number;
	height: number;
}

export interface Placement {
	x: number;
	y: number;
	scale: number;
	rotate: number;
	opacity: number;
}

export interface Box {
	width: number;
	height: number;
	gap: number;
	/** How far each step away from the centre moves down. */
	drop: number;
}

const SCALES = [1, 0.68, 0.5, 0.4];
const ANGLES = [0, 4, 9, 13];
const DROPS = [0, 1, 3, 5];

/** The slide's size in the centre, fitted inside the box. */
export const fit = (slide: Slide, box: Box) => {
	const ratio = slide.width / slide.height;
	return ratio > box.width / box.height
		? {width: box.width, height: box.width / ratio}
		: {width: box.height * ratio, height: box.height};
};

/** Where each slide sits, measured from the centre of the stage. */
export const placeSlides = (
	slides: Slide[],
	current: number,
	box: Box,
): Placement[] => {
	const count = slides.length;
	const sizes = slides.map((slide) => fit(slide, box));
	return slides.map((_, index) => {
		const offset = slideOffset(index, current, count);
		const side = Math.sign(offset);
		const steps = Math.abs(offset);
		const level = Math.min(steps, SCALES.length - 1);
		let x = 0;
		for (let step = 1; step <= steps; step++) {
			const inner = wrap(current + side * (step - 1), count);
			const outer = wrap(current + side * step, count);
			const scaleAt = (n: number) => SCALES[Math.min(n, SCALES.length - 1)];
			x +=
				(sizes[inner].width * scaleAt(step - 1)) / 2 +
				box.gap +
				(sizes[outer].width * scaleAt(step)) / 2;
		}
		return {
			x: side * x,
			y: DROPS[level] * box.drop,
			scale: SCALES[level],
			rotate: side * ANGLES[level],
			opacity: steps === 0 ? 1 : steps === 1 ? 0.75 : 0,
		};
	});
};
