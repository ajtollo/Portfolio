import {EMAIL, MAILTO, SOCIAL_LINKS} from '../data/links';
import {hasSupabase} from '../lib/env';
import {Availability} from './Availability';
import {ContactForm} from './ContactForm';
import {CopyEmail} from './CopyEmail';
import {GridRow} from './GridLines';
import {Reveal} from './Reveal';

export const ContactSection = () => {
	const [name, domain] = EMAIL.split('@');
	return (
		<section
			id="contact"
			tabIndex={-1}
			aria-labelledby="contact-title"
			className="relative"
		>
			<GridRow color="contact" />
			<div className="page grid gap-12 py-16 lg:grid-cols-2 lg:gap-0 lg:py-24">
				<div className="flex flex-col items-start gap-5 lg:gap-7 lg:pr-6">
					<Reveal>
						<h2 id="contact-title" className="text-heading">
							Contact
						</h2>
					</Reveal>
					<Reveal delay={80}>
						<a
							href={MAILTO}
							className="group quiet-link text-[min(29px,7.4vw)] font-medium leading-[1.2] tracking-[-0.015em] md:text-[56px] md:leading-[1.06] md:tracking-[-0.03em] lg:text-[min(48px,3.35vw)]"
						>
							{name}
							<span className="inline-block text-contact transition-transform duration-700 ease-out group-hover:rotate-[360deg]">
								@
							</span>
							{domain}
						</a>
					</Reveal>
					<Reveal delay={160} className="flex flex-wrap items-center gap-6">
						<CopyEmail />
						{/* Wide screens already show these at the side of every page. */}
						{SOCIAL_LINKS.map((link) => (
							<a
								key={link.name}
								href={link.href}
								target="_blank"
								rel="noreferrer"
								className="text-link text-body lg:hidden"
							>
								{link.name}
							</a>
						))}
					</Reveal>
					<Reveal
						delay={240}
						className="flex flex-col gap-1 text-body lg:mt-auto"
					>
						<Availability />
						<p className="text-text-muted">Davao · GMT+8</p>
					</Reveal>
				</div>
				{hasSupabase && (
					// Reaches past the page column so its edges sit on the grid lines.
					<Reveal delay={120} className="-mx-3 md:-mx-6 lg:ml-0">
						<h3 className="px-3 pb-3 text-title md:px-6 lg:pt-2">
							Or send a message
						</h3>
						<ContactForm />
					</Reveal>
				)}
			</div>
		</section>
	);
};
