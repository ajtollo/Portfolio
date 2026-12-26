import type {Picture} from '../data/types';

const WIDTHS = [480, 960, 1440];

export const pictureWidths = ({width, widths}: Picture) =>
	widths ?? [...WIDTHS.filter((size) => size < width * 0.95), width];

export const pictureSource = (picture: Picture) => {
	if (/^https:\/\//.test(picture.src)) return {src: picture.src};
	const widths = pictureWidths(picture);
	const file = (width: number) => `/works/${picture.src}-${width}.webp`;
	return {
		src: file(widths[Math.min(1, widths.length - 1)]),
		srcSet: widths.map((width) => `${file(width)} ${width}w`).join(', '),
	};
};
