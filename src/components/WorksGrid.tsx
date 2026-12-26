import {useLayoutEffect, useRef} from 'react';
import {Link} from 'react-router-dom';
import {tagById} from '../data/tags';
import type {Work} from '../data/types';
import {prefersReducedMotion} from '../lib/motion';
import {Reveal} from './Reveal';
import {WorkPicture} from './WorkPicture';

const TIMING = {duration: 450, easing: 'cubic-bezier(0.2, 0, 0, 1)'};

export const WorksGrid = ({works}: {works: Work[]}) => {
	const list = useRef<HTMLUListElement>(null);
	const lastPlaces = useRef(new Map<string, {x: number; y: number}>());

	// Cards that stay glide from their old place; new ones fade in.
	useLayoutEffect(() => {
		const before = lastPlaces.current;
		const after = new Map<string, {x: number; y: number}>();
		const animate = before.size > 0 && !prefersReducedMotion();
		for (const card of list.current?.children ?? []) {
			if (!(card instanceof HTMLElement)) continue;
			const slug = card.dataset.slug!;
			const place = {x: card.offsetLeft, y: card.offsetTop};
			after.set(slug, place);
			if (!animate || !card.animate) continue;
			const old = before.get(slug);
			if (!old)
				card.animate(
					[
						{opacity: 0, transform: 'scale(0.97)'},
						{opacity: 1, transform: 'none'},
					],
					TIMING,
				);
			else if (old.x !== place.x || old.y !== place.y)
				card.animate(
					[
						{
							transform: `translate(${old.x - place.x}px, ${old.y - place.y}px)`,
						},
						{transform: 'none'},
					],
					TIMING,
				);
		}
		lastPlaces.current = after;
	}, [works]);

	return (
		<ul
			ref={list}
			className="relative grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6 md:gap-y-10 lg:gap-x-12 lg:gap-y-14"
		>
			{works.map((work, index) => (
				<li
					key={work.slug}
					data-slug={work.slug}
					className={work.wide ? 'col-span-2' : ''}
				>
					<Reveal delay={(index % 4) * 80}>
						<Link
							to={`/works/${work.slug}`}
							className="group block"
							aria-label={`${work.title}, ${work.year}`}
						>
							<div
								className={`overflow-hidden rounded-lg bg-image-empty md:aspect-auto md:h-[clamp(190px,27vw,328px)] ${work.wide ? 'aspect-video' : 'aspect-square'}`}
							>
								<WorkPicture
									picture={work.cover}
									alt=""
									sizes={
										work.wide
											? '(min-width: 768px) min(584px, 45vw), calc(100vw - 40px)'
											: '(min-width: 768px) min(330px, 27vw), 45vw'
									}
									eager={index < 2}
									className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
								/>
							</div>
							<div className="mt-3.5 flex justify-between gap-4">
								<h2 className="text-title transition-colors group-hover:text-tech">
									{work.title}
								</h2>
								<p className="text-text-muted">{work.year}</p>
							</div>
							<p className="text-text-muted">
								{work.tags.map((tag) => tagById(tag).name).join(', ')}
							</p>
						</Link>
					</Reveal>
				</li>
			))}
		</ul>
	);
};
