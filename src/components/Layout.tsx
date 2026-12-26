import {useEffect, useRef} from 'react';
import {Outlet, ScrollRestoration, useLocation} from 'react-router-dom';
import {ConsentBar} from './ConsentBar';
import {Footer} from './Footer';
import {GridColumns} from './GridLines';
import {Header} from './Header';
import {PageFrame} from './PageFrame';

export const Layout = () => {
	const {pathname} = useLocation();
	const main = useRef<HTMLElement>(null);
	const lastPath = useRef(pathname);

	// Moves keyboard and screen reader users to the new page.
	useEffect(() => {
		if (lastPath.current === pathname) return;
		lastPath.current = pathname;
		main.current?.focus({preventScroll: true});
	}, [pathname]);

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
