import {EMAIL, MAILTO, SOCIAL_LINKS} from '../data/links';
import {hasSupabase} from '../lib/env';
import {ContactForm} from './ContactForm';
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
			<div className="page flex flex-col items-start gap-5 py-16 lg:gap-7 lg:py-24">
				<Reveal>
					<h2 id="contact-title" className="text-heading">
						Contact
					</h2>
				</Reveal>
				<Reveal delay={80}>
					<a
						href={MAILTO}
						className="group quiet-link text-[min(29px,7.4vw)] font-medium leading-[1.2] tracking-[-0.015em] md:text-[56px] md:leading-[1.06] md:tracking-[-0.03em] lg:text-[72px]"
					>
						{name}
						<span className="inline-block text-contact transition-transform duration-700 ease-out group-hover:rotate-[360deg]">
							@
						</span>
						{domain}
					</a>
				</Reveal>
				{/* Wide screens already show these at the side of every page. */}
				<div className="flex gap-6 text-body lg:hidden">
					{SOCIAL_LINKS.map((link) => (
						<a
							key={link.name}
							href={link.href}
							target="_blank"
							rel="noreferrer"
							className="text-link"
						>
							{link.name}
						</a>
					))}
				</div>
				{hasSupabase && (
					<Reveal className="mt-6 flex w-full flex-col justify-between gap-6 lg:mt-10 lg:flex-row">
						<h3 className="text-title">Or send a message</h3>
						<div className="w-full lg:w-[900px]">
							<ContactForm />
						</div>
					</Reveal>
				)}
			</div>
		</section>
	);
};
