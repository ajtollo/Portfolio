import type {MouseEvent, ReactNode} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {prefersReducedMotion} from '../lib/motion';

/** Opens a section of a page, scrolling smoothly when it is this page. */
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
		if (!here || event.metaKey || event.ctrlKey || event.shiftKey) return;
		const target = document.getElementById(section);
		target?.scrollIntoView({
			behavior: prefersReducedMotion() ? 'auto' : 'smooth',
		});
		target?.focus({preventScroll: true});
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
