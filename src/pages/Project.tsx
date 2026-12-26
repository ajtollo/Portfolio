import {useMemo, type CSSProperties} from 'react';
import {Link, useParams} from 'react-router-dom';
import {BackLink} from '../components/BackLink';
import {GridRow} from '../components/GridLines';
import {Reveal} from '../components/Reveal';
import {WorkPicture} from '../components/WorkPicture';
import {MAILTO} from '../data/links';
import {tagById} from '../data/tags';
import type {GalleryItem, Work} from '../data/types';
import {nextWork} from '../data/works';
import {useContent} from '../lib/content';
import {workMeta} from '../lib/meta';
import {usePageMeta} from '../lib/usePageMeta';
import {NotFound} from './NotFound';

const SPANS = {
	1: 'lg:col-span-1',
	2: 'col-span-2',
	4: 'col-span-2 lg:col-span-4',
};
const SIZES = {
	1: '(min-width: 1200px) 268px, 45vw',
	2: '(min-width: 1200px) 584px, 92vw',
	4: '(min-width: 1200px) 1216px, 92vw',
};

const GalleryPicture = ({item, eager}: {item: GalleryItem; eager: boolean}) => {
	if (item.backing)
		return (
			<div className="rounded-lg lg:bg-image-empty lg:p-12">
				<WorkPicture
					picture={item}
					sizes={`(min-width: ${item.backing + 100}px) ${item.backing}px, 92vw`}
					eager={eager}
					className="mx-auto h-auto w-full rounded-lg bg-image-empty"
					style={{maxWidth: item.backing}}
				/>
			</div>
		);
	const own = `${item.width} / ${item.height}`;
	return (
		<WorkPicture
			picture={item}
			sizes={SIZES[item.span]}
			eager={eager}
			className={`aspect-[--small] h-auto w-full rounded-lg bg-image-empty object-cover lg:aspect-[--wide]`}
			style={
				{
					'--small': item.mobileRatio ?? own,
					'--wide': item.ratio ?? own,
				} as CSSProperties
			}
		/>
	);
};

const ProjectPage = ({work, next}: {work: Work; next: Work}) => {
	usePageMeta(useMemo(() => workMeta(work), [work]));
	return (
		<>
			<article className="relative">
				<GridRow color="art" />
				<div className="page pb-14 pt-6 lg:pb-24 lg:pt-10">
					<BackLink to="/works">All works</BackLink>
					<div className="mt-6 flex flex-col gap-3 lg:mt-10 lg:gap-4">
						<ul className="flex flex-wrap gap-4" aria-label="Tags">
							{work.tags.map((id) => {
								const tag = tagById(id);
								return (
									<li key={id}>
										<Link
											to={`/works?tag=${id}`}
											className="underline-offset-[3px] hover:underline"
											style={{color: `var(--${tag.accent})`}}
										>
											{tag.name}
										</Link>
									</li>
								);
							})}
						</ul>
						<h1 className="max-w-[1090px] text-balance text-display-small lg:text-display">
							{work.title}
						</h1>
						{work.summary && (
							<p className="max-w-[700px] text-body text-text-muted">
								{work.summary}
							</p>
						)}
					</div>
					<dl className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 border-y border-line py-5 lg:mt-14 lg:grid-cols-4 lg:gap-x-12 lg:py-6">
						{work.facts.map((fact) => (
							<div key={fact.label} className="flex flex-col gap-1">
								<dt className="text-text-muted">{fact.label}</dt>
								<dd className="lg:text-body">{fact.value}</dd>
							</div>
						))}
					</dl>
					<div className="mt-8 grid grid-cols-2 gap-4 lg:mt-14 lg:grid-cols-4 lg:gap-12">
						{work.gallery.map((item, index) => (
							<Reveal
								key={item.src}
								className={item.backing ? SPANS[4] : SPANS[item.span]}
							>
								<GalleryPicture item={item} eager={index === 0} />
							</Reveal>
						))}
					</div>
				</div>
			</article>
			<section
				id="contact"
				tabIndex={-1}
				aria-label="Next project and contact"
				className="relative"
			>
				<GridRow color="contact" />
				<div className="page grid gap-4 py-10 lg:grid-cols-2 lg:gap-12 lg:py-[72px]">
					<Link
						to={`/works/${next.slug}`}
						className="group flex min-h-[120px] items-center gap-4 rounded-lg border border-line bg-background p-4 transition-colors hover:border-text-muted lg:min-h-[176px] lg:gap-6 lg:px-6"
					>
						<WorkPicture
							picture={next.cover}
							alt=""
							sizes="200px"
							className="h-20 w-28 shrink-0 rounded bg-image-empty object-cover transition-transform duration-500 group-hover:scale-105 lg:h-32 lg:w-[200px]"
						/>
						<span className="flex flex-col gap-1.5">
							<span className="text-text-muted">
								Next project{' '}
								<span
									className="ml-1 inline-block transition-transform group-hover:translate-x-1.5"
									aria-hidden="true"
								>
									→
								</span>
							</span>
							<span className="text-title lg:text-heading">{next.title}</span>
						</span>
					</Link>
					<a
						href={MAILTO}
						className="group flex min-h-[120px] flex-col justify-center gap-1.5 rounded-lg bg-tech p-4 text-background transition-colors hover:bg-text lg:min-h-[176px] lg:px-6"
					>
						<span className="text-title lg:text-heading">
							Want something like this?
						</span>
						<span>
							Get in touch{' '}
							<span
								className="ml-1 inline-block transition-transform group-hover:translate-x-1.5"
								aria-hidden="true"
							>
								→
							</span>
						</span>
					</a>
				</div>
			</section>
		</>
	);
};

export const Project = () => {
	const {slug = ''} = useParams();
	const {works, settled} = useContent();
	const work = works.find((item) => item.slug === slug);
	if (work) return <ProjectPage work={work} next={nextWork(works, slug)} />;
	if (settled) return <NotFound />;
	return (
		<p className="page py-28 text-body text-text-muted" role="status">
			Loading…
		</p>
	);
};
