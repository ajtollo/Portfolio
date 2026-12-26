import {Link, useLocation} from 'react-router-dom';
import {SectionLink} from './SectionLink';

/** Home, works and project pages have a contact part of their own. */
const contactPath = (pathname: string) =>
	pathname === '/' || pathname === '/works' || pathname.startsWith('/works/')
		? pathname
		: '/';

export const Header = () => {
	const {pathname} = useLocation();
	const inWorks = pathname === '/works' || pathname.startsWith('/works/');
	const link = 'quiet-link py-2.5';
	return (
		<header className="page flex h-[68px] items-center justify-between lg:h-[88px]">
			<Link to="/" className="quiet-link py-2.5 text-title">
				Khesir
			</Link>
			<nav aria-label="Main" className="flex gap-[18px] md:gap-8">
				<Link
					to="/works"
					aria-current={pathname === '/works' ? 'page' : undefined}
					className={`${link} ${inWorks ? 'text-tech' : ''}`}
				>
					Works
				</Link>
				<SectionLink path="/" section="experience" className={link}>
					Experience
				</SectionLink>
				<SectionLink
					path={contactPath(pathname)}
					section="contact"
					className={link}
				>
					Contact
				</SectionLink>
			</nav>
		</header>
	);
};
