import type {MouseEvent, ReactNode} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {glideNextScroll} from '../lib/motion';

/** Glides to a section of this page, or of another page once it opens. */
export const SectionLink = ({
	path,
	section,
	className,
	children,
}: {
	path: string;
	section: string;
	className?: string;
	children: ReactNode;
}) => {
	const {pathname, search} = useLocation();
	const here = pathname === path;

	const onClick = (event: MouseEvent) => {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
			return;
		glideNextScroll();
		if (here) document.getElementById(section)?.focus({preventScroll: true});
	};

	return (
		<Link
			to={{pathname: path, search: here ? search : '', hash: section}}
			preventScrollReset={here}
			onClick={onClick}
			className={className}
		>
			{children}
		</Link>
	);
};
