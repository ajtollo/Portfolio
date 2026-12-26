import {SOCIAL_LINKS} from '../data/links';
import {prefersReducedMotion} from '../lib/motion';
import {Arrow} from './Icons';
import {ThemeSwitch} from './ThemeSwitch';

const backToTop = () => {
	window.scrollTo({
		top: 0,
		behavior: prefersReducedMotion() ? 'auto' : 'smooth',
	});
	document.getElementById('main')?.focus({preventScroll: true});
};

/** Side lines, theme switch, social links and back to top. Wide screens only. */
export const PageFrame = () => (
	<div className="hidden lg:block">
		<div className="fixed left-[32.5px] top-0 z-20 flex h-[calc(100vh-96px)] w-[23px] flex-col items-center gap-5">
			<span className="w-px grow-[4] basis-0 bg-line" aria-hidden="true" />
			<ThemeSwitch
				order={['light', 'dark']}
				className="flex-col gap-5"
				buttonClassName="rotate-180 [writing-mode:vertical-rl]"
			/>
			<span className="w-px grow-[3] basis-0 bg-line" aria-hidden="true" />
		</div>
		<nav
			aria-label="Social links"
			className="fixed right-[32.5px] top-0 z-20 flex h-screen w-[23px] flex-col items-center gap-5"
		>
			<span className="w-px flex-1 bg-line" aria-hidden="true" />
			{SOCIAL_LINKS.map(({name, href}) => (
				<a
					key={name}
					href={href}
					target="_blank"
					rel="noreferrer"
					className="quiet-link [writing-mode:vertical-rl]"
				>
					{name}
				</a>
			))}
			<span className="w-px flex-1 bg-line" aria-hidden="true" />
		</nav>
		<button
			type="button"
			onClick={backToTop}
			aria-label="Back to top"
			className="group fixed bottom-6 left-5 z-20 flex size-12 items-center justify-center rounded-full border border-line bg-background text-tech transition-colors hover:border-tech"
		>
			<Arrow
				to="up"
				className="transition-transform group-hover:-translate-y-1"
			/>
		</button>
	</div>
);
