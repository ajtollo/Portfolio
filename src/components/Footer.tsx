import {NavLink} from 'react-router-dom';
import {GridRow} from './GridLines';
import {ThemeSwitch} from './ThemeSwitch';

const LINKS = [
	{to: '/privacy', name: 'Privacy'},
	{to: '/terms', name: 'Terms'},
	{to: '/privacy-settings', name: 'Privacy settings'},
];

export const Footer = () => (
	<footer className="relative">
		<GridRow color="available" />
		<div className="page flex flex-wrap items-center justify-between gap-y-2 py-5 text-text-muted lg:py-10">
			<nav aria-label="Site" className="flex w-full gap-6 lg:order-2 lg:w-auto">
				{LINKS.map(({to, name}) => (
					<NavLink
						key={to}
						to={to}
						className={({isActive}) =>
							`quiet-link py-[11px] ${isActive ? 'text-text' : ''}`
						}
					>
						{name}
					</NavLink>
				))}
			</nav>
			<p>© 2026 Khesir</p>
			<ThemeSwitch
				order={['dark', 'light']}
				className="-mr-2 gap-1 lg:hidden"
				buttonClassName="px-2 py-[11px]"
			/>
		</div>
	</footer>
);
