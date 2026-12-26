import {Link} from 'react-router-dom';
import {Carousel} from '../components/Carousel';
import {ContactSection} from '../components/ContactSection';
import {GridRow} from '../components/GridLines';
import {Arrow} from '../components/Icons';
import {SectionLink} from '../components/SectionLink';
import {selectedWorks} from '../data/works';
import {useContent} from '../lib/content';
import {RESUME_URL} from '../lib/env';
import {homeMeta} from '../lib/meta';
import {usePageMeta} from '../lib/usePageMeta';

export const Home = () => {
	usePageMeta(homeMeta);
	const {works, experience} = useContent();
	const selected = selectedWorks(works);

	return (
		<>
			<div className="relative">
				<GridRow color="tech" />
				<div className="page flex flex-col gap-6 py-16 lg:gap-9 lg:pb-24 lg:pt-28">
					<h1 className="max-w-[1090px] text-display-small md:text-[56px] md:leading-[1.06] lg:text-display">
						I&apos;m AJ, or Khesir online. I build{' '}
						<span className="text-software">software</span>, make{' '}
						<span className="text-art">art</span> for a living, and I&apos;m
						growing into <span className="text-tech">technical art</span>.
					</h1>
					<div className="flex flex-col gap-1 text-body lg:flex-row lg:gap-7">
						<p className="flex gap-2.5">
							<span
								className="mt-[9.5px] size-2 shrink-0 rounded-full bg-available"
								aria-hidden="true"
							/>
							Open for commissions, part-time and freelance work
						</p>
						<p className="text-text-muted">Davao · GMT+8</p>
						<p className="flex flex-wrap gap-x-6 pt-2 lg:gap-7 lg:pt-0">
							{RESUME_URL && (
								<a
									href={RESUME_URL}
									target="_blank"
									rel="noreferrer"
									className="quiet-link"
								>
									Software résumé <span aria-hidden="true">↗</span>
								</a>
							)}
							<SectionLink path="/" section="contact" className="quiet-link">
								Get in touch <span aria-hidden="true">→</span>
							</SectionLink>
						</p>
					</div>
				</div>
			</div>

			<section aria-labelledby="selected-works" className="relative">
				<GridRow color="art" />
				<div className="py-16 lg:py-24">
					{selected.length > 0 && <Carousel works={selected} />}
					<div className="page mt-9 lg:mt-10">
						<Link
							to="/works"
							className="quiet-link inline-flex items-center gap-2.5 py-2 text-body underline decoration-1 underline-offset-[3px]"
						>
							View all {works.length} works
							<Arrow to="right" className="text-tech" />
						</Link>
					</div>
				</div>
			</section>

			<section
				id="experience"
				tabIndex={-1}
				aria-labelledby="experience-title"
				className="relative"
			>
				<GridRow color="software" />
				<div className="page flex flex-col justify-between gap-6 py-16 lg:flex-row lg:py-24">
					<h2 id="experience-title" className="text-heading">
						Experience
					</h2>
					<ul className="w-full lg:w-[900px]">
						{experience.map((item) => (
							<li
								key={`${item.role} ${item.company}`}
								className="flex justify-between gap-4 border-t border-line py-[22px]"
							>
								<div>
									<h3 className="text-title">{item.role}</h3>
									<p className="mt-0.5 text-text-muted">{item.company}</p>
								</div>
								<p
									className="shrink-0"
									style={{color: `var(--${item.accent})`}}
								>
									{item.dates}
								</p>
							</li>
						))}
					</ul>
				</div>
			</section>

			<ContactSection />
		</>
	);
};
