import type {CSSProperties, ReactNode} from 'react';
import {useSeen} from '../lib/motion';

/** Slides its contents up as they scroll into view. */
export const Reveal = ({
	delay = 0,
	className = '',
	children,
}: {
	delay?: number;
	className?: string;
	children: ReactNode;
}) => {
	const [ref, seen] = useSeen<HTMLDivElement>();
	return (
		<div
			ref={ref}
			className={`reveal ${seen ? 'seen' : ''} ${className}`}
			style={{'--delay': `${delay}ms`} as CSSProperties}
		>
			{children}
		</div>
	);
};
