import {useEffect, useState, type ReactNode} from 'react';
import {Link} from 'react-router-dom';
import {Github, Link as LinkIcon} from 'lucide-react';
import {ContactDialog} from '../dashboard/ContactDialog';
import {MarkDownComponent} from '@/app/_components/readPage/readingPage';
import {getAbout} from '@/data/about';
import {getCategoryFilters} from '@/data/categories';
import {getJourney} from '@/data/journey';
import {getProfile, type SocialLink} from '@/data/profile';
import {getProjects, type Project} from '@/data/projects';
import {getServices} from '@/data/services';
import {arrangeWork} from './arrangeWork';
import '@/css/terminal-mock.css';
import '@/css/terminal-dashboard.css';
import '@/css/studio.css';

const NAV_ITEMS = [
	{id: 'home', label: 'Home'},
	{id: 'services', label: 'Services'},
	{id: 'work', label: 'Work'},
	{id: 'about', label: 'About'},
	{id: 'experience', label: 'Experience'},
	{id: 'contact', label: 'Contact'},
];
const HEADER_OFFSET = 180;

function useActiveSection(): string {
	const [active, setActive] = useState('home');

	useEffect(() => {
		function onScroll() {
			const atBottom =
				window.scrollY > 0 &&
				window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
			if (atBottom) {
				setActive('contact');
				return;
			}
			const passed = NAV_ITEMS.filter(({id}) => {
				const el = document.getElementById(id);
				return el && el.getBoundingClientRect().top <= HEADER_OFFSET;
			});
			setActive(passed[passed.length - 1]?.id ?? 'home');
		}
		onScroll();
		window.addEventListener('scroll', onScroll, {passive: true});
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return active;
}

function Tag({children, dot = false}: {children: ReactNode; dot?: boolean}) {
	return (
		<span className="studio-tag">
			{dot && <span className="studio-dot" />}
			{children}
		</span>
	);
}

function Eyebrow({children}: {children: ReactNode}) {
	return (
		<p className="studio-eyebrow">
			<span>{'//'}</span> {children}
		</p>
	);
}

interface SectionHeaderProps {
	number: string;
	title: string;
	lede?: string;
}

function SectionHeader({number, title, lede}: SectionHeaderProps) {
	return (
		<header className="studio-section-head">
			<div className="studio-section-row">
				<span className="studio-section-num">{number}</span>
				<h2>{title}</h2>
				<span className="studio-rule" />
			</div>
			{lede && <p className="studio-lede">{lede}</p>}
		</header>
	);
}

function SocialIcon({label}: {label: string}) {
	if (label === 'GitHub') return <Github size={18} aria-hidden="true" />;
	if (label === 'X') return <img src="/img/studio/icon-x.svg" alt="" width={18} height={18} />;
	return <LinkIcon size={18} aria-hidden="true" />;
}

function SocialLinks({links, className}: {links: SocialLink[]; className: string}) {
	return (
		<>
			{links.map((s) => (
				<a
					key={s.label}
					className={className}
					href={s.href}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={s.label}
				>
					<SocialIcon label={s.label} />
				</a>
			))}
		</>
	);
}

type WorkVariant = 'lead' | 'tile' | 'build';

function WorkCard({project, label, variant}: {project: Project; label: string; variant: WorkVariant}) {
	const image = project.images[0];
	const link = {
		to: `/work/view/${encodeURIComponent(project.name.replace(/\s+/g, '-'))}?id=${project.id}`,
		state: {from: '/studio'},
	};

	if (variant === 'build') {
		return (
			<Link {...link} className="studio-build">
				<div className="studio-build-img">
					{image && <img src={image} alt="" loading="lazy" />}
				</div>
				<div className="studio-build-body">
					<div className="studio-build-title">
						<h3>{project.name}</h3>
						<span>{project.year}</span>
					</div>
					{project.description && <p>{project.description}</p>}
					<div className="studio-tags">
						{project.tags.slice(0, 3).map((t) => (
							<Tag key={t}>{t}</Tag>
						))}
					</div>
				</div>
			</Link>
		);
	}

	return (
		<Link {...link} className={`studio-tile studio-tile--${variant}`}>
			{image && <img src={image} alt="" loading="lazy" />}
			<div className="studio-tile-caption">
				<span className="studio-tile-meta">
					{label} · {project.year}
				</span>
				<h3>{project.name}</h3>
			</div>
		</Link>
	);
}

function WorkSection() {
	const [filter, setFilter] = useState('all');
	const categories = getCategoryFilters();
	const projects = getProjects().filter((p) => filter === 'all' || p.category === filter);
	const {lead, side, rest} = arrangeWork(projects);
	const labelFor = (p: Project) => categories.find((c) => c.value === p.category)?.label ?? p.role;

	return (
		<section id="work">
			<SectionHeader
				number="02"
				title="Selected work"
				lede="Software, games and illustration in one place. Open any piece for the details."
			/>
			<div className="studio-tags studio-filters" role="group" aria-label="Filter work">
				{[{value: 'all', label: 'All'}, ...categories].map((c) => (
					<button
						key={c.value}
						type="button"
						className="studio-tag"
						aria-pressed={filter === c.value}
						onClick={() => setFilter(c.value)}
					>
						{c.label}
					</button>
				))}
			</div>
			<div className="studio-work">
				{lead && (
					<div className="studio-work-top">
						<WorkCard project={lead} label={labelFor(lead)} variant="lead" />
						{side.length > 0 && (
							<div className="studio-work-side">
								{side.map((p) => (
									<WorkCard key={p.id} project={p} label={labelFor(p)} variant="tile" />
								))}
							</div>
						)}
					</div>
				)}
				{rest.length > 0 && (
					<div className="studio-work-rest">
						{rest.map((p) => (
							<WorkCard
								key={p.id}
								project={p}
								label={labelFor(p)}
								variant={p.category === 'illustration' ? 'tile' : 'build'}
							/>
						))}
					</div>
				)}
			</div>
		</section>
	);
}

export default function StudioPage() {
	const active = useActiveSection();
	const profile = getProfile();
	const about = getAbout();
	const services = getServices();
	const journey = getJourney();

	return (
		<div className="studio-page">
			<div className="studio-glows" aria-hidden="true">
				<img className="studio-glow-amber" src="/img/studio/glow-amber.svg" alt="" />
				<img className="studio-glow-plum" src="/img/studio/glow-plum.svg" alt="" />
			</div>

			<header className="studio-header">
				<a href="#home" className="studio-logo">
					<img src="/img/studio/star.svg" alt="" width={26} height={26} />
					Khesir
				</a>
				<nav className="studio-nav" aria-label="Sections">
					{NAV_ITEMS.map((item) => (
						<a
							key={item.id}
							href={`#${item.id}`}
							aria-current={active === item.id ? 'true' : undefined}
						>
							{item.label}
						</a>
					))}
				</nav>
				<div className="studio-header-right">
					<span className="studio-status">
						<span className="studio-dot" /> Open for work
					</span>
					<ContactDialog
						fallbackEmail={profile.contactEmail}
						trigger={<span className="studio-btn">Start a project →</span>}
					/>
				</div>
			</header>

			<aside className="studio-rail" aria-label="Social links">
				<span className="studio-rail-line" />
				<SocialLinks links={profile.socialLinks} className="studio-chip" />
				<span className="studio-rail-line" />
				<span className="studio-rail-label">Follow</span>
			</aside>

			<main className="studio-content">
				<section id="home" className="studio-hero">
					<img className="studio-hero-art" src="/img/studio/hero.webp" alt="" />
					<div className="studio-hero-copy">
						<Eyebrow>AJ, online as Khesir</Eyebrow>
						<h1>
							Building software,
							<br />
							making art.
						</h1>
						<p>
							{about.greeting} {profile.bio}.
						</p>
						<div className="studio-actions">
							<a href="#work" className="studio-btn">
								See my work →
							</a>
							<ContactDialog
								fallbackEmail={profile.contactEmail}
								trigger={<span className="studio-btn studio-btn--ghost">Get in touch</span>}
							/>
						</div>
						<div className="studio-tags">
							<Tag dot>Open for work</Tag>
							{profile.role.split('|').map((r) => (
								<Tag key={r}>{r.trim()}</Tag>
							))}
							<Tag>{profile.location}</Tag>
						</div>
					</div>
					<span className="studio-credit">"Sunday on the Settee" · personal · 2025</span>
				</section>

				<section id="services">
					<SectionHeader number="01" title="What I do" />
					<div className="studio-grid-3">
						{services.map((s) => (
							<article key={s.id} className="studio-card">
								<span className={`studio-label${s.available ? ' studio-label--on' : ''}`}>
									{s.available ? 'Available' : 'Not booking yet'}
								</span>
								<h3>{s.title}</h3>
								<span className="studio-card-meta">{s.badge}</span>
								<p>{s.description}</p>
							</article>
						))}
					</div>
				</section>

				<WorkSection />

				<section id="about">
					<img
						className="studio-objects studio-float"
						src="/img/studio/objects-3d.webp"
						alt=""
						width={225}
						height={150}
					/>
					<SectionHeader number="03" title="Who’s behind Khesir" />
					<div className="studio-about">
						<article className="studio-person">
							<img src={profile.avatarSrc} alt="Portrait of AJ" />
							<h3>AJ</h3>
							<Tag dot>{profile.location}</Tag>
							{about.education.map((e) => (
								<p key={e.degree}>
									{e.degree}, {e.school} ({e.yearRange})
								</p>
							))}
						</article>
						<div>
							<div className="studio-bio">
								<MarkDownComponent markdown={about.bio.join('\n\n')} />
							</div>
							<dl className="studio-skills">
								{about.technicalSkills.map((group) => (
									<div key={group.category}>
										<dt>{group.category}</dt>
										<dd className="studio-tags">
											{group.items.map((item) => (
												<Tag key={item}>{item}</Tag>
											))}
										</dd>
									</div>
								))}
							</dl>
						</div>
					</div>
				</section>

				<section id="experience">
					<SectionHeader number="04" title="Where I’ve worked" />
					<div className="studio-jobs">
						{journey.flatMap((entry) =>
							entry.positions.map((pos) => (
								<article key={`${entry.id}-${pos.title}`} className="studio-card studio-job">
									<span className={`studio-label${pos.current ? ' studio-label--on' : ''}`}>
										{pos.current ? `Now · ${pos.yearRange}` : pos.yearRange}
									</span>
									<div>
										<h3>{pos.title}</h3>
										<span className="studio-card-meta">{entry.company}</span>
									</div>
									<div>
										{pos.description && <p>{pos.description}</p>}
										<div className="studio-tags">
											{pos.skills.map((s) => (
												<Tag key={s}>{s}</Tag>
											))}
										</div>
									</div>
								</article>
							)),
						)}
					</div>
				</section>

				<section id="contact" className="studio-cta-wrap">
					<div className="studio-cta">
						<img className="studio-cta-glow" src="/img/studio/glow-cta.svg" alt="" />
						<div className="studio-cta-copy">
							<Eyebrow>let’s work together</Eyebrow>
							<h2>
								Have something
								<br />
								you want built?
							</h2>
							<p>Tell me about it and I’ll get back to you.</p>
						</div>
						<div className="studio-cta-actions">
							<ContactDialog
								fallbackEmail={profile.contactEmail}
								trigger={<span className="studio-btn">Send a message →</span>}
							/>
							<div className="studio-actions">
								<SocialLinks links={profile.socialLinks} className="studio-social" />
								<a
									className="studio-social"
									href={`mailto:${profile.contactEmail}`}
									aria-label="Email"
								>
									<img src="/img/studio/icon-mail.svg" alt="" width={19} height={19} />
								</a>
							</div>
						</div>
					</div>
					<img
						className="studio-star studio-float"
						src="/img/studio/star-3d.webp"
						alt=""
						width={260}
						height={260}
					/>
				</section>

				<footer className="studio-footer">
					<span>© {new Date().getFullYear()} AJ — Khesir</span>
					<span>{profile.location}</span>
				</footer>
			</main>
		</div>
	);
}
