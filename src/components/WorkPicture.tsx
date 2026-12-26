import type {ImgHTMLAttributes} from 'react';
import type {Picture} from '../data/types';
import {pictureSource} from '../lib/picture';

export const WorkPicture = ({
	picture,
	sizes,
	alt = picture.alt,
	eager = false,
	...rest
}: {
	picture: Picture;
	sizes: string;
	alt?: string;
	eager?: boolean;
} & Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'>) => (
	<img
		{...pictureSource(picture)}
		sizes={sizes}
		alt={alt}
		width={picture.width}
		height={picture.height}
		loading={eager ? 'eager' : 'lazy'}
		decoding="async"
		draggable={false}
		{...rest}
	/>
);
