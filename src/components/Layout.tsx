import {useEffect, useRef} from 'react';
import {Outlet, ScrollRestoration, useLocation} from 'react-router-dom';
import {endGlide} from '../lib/motion';
import {ConsentBar} from './ConsentBar';
import {Footer} from './Footer';
import {GridColumns} from './GridLines';
import {Header} from './Header';
import {PageFrame} from './PageFrame';

export const Layout = () => {
	const {pathname, hash, key} = useLocation();
	const main = useRef<HTMLElement>(null);
	const lastPath = useRef(pathname);

	// The scroll to a section has started by now, so later ones jump again.
	useEffect(endGlide, [key]);

	// Moves keyboard and screen reader users to the new page or section.
	useEffect(() => {
		if (lastPath.current === pathname) return;
		lastPath.current = pathname;
		const section = hash && document.getElementById(hash.slice(1));
		(section || main.current)?.focus({preventScroll: true});
	}, [pathname, hash]);

	return (
		<div className="relative min-h-screen">
			<a
				href="#main"
				className="button fixed left-5 top-3 z-30 -translate-y-20 focus:translate-y-0"
			>
				Skip to content
			</a>
			<GridColumns />
			<div className="relative flex min-h-screen flex-col">
				<Header />
				<main id="main" ref={main} tabIndex={-1} className="flex-1">
					<div key={pathname} className="page-in">
						<Outlet />
					</div>
				</main>
				<Footer />
				<ConsentBar />
			</div>
			<PageFrame />
			<ScrollRestoration />
		</div>
	);
};
