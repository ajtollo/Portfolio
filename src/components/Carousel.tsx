import {
	useEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
	type MouseEvent,
	type PointerEvent,
} from 'react';
import {Link} from 'react-router-dom';
import type {Work} from '../data/types';
import {fit, placeSlides, slideOffset, wrap, type Box} from '../lib/carousel';
import {Arrow} from './Icons';
import {WorkPicture} from './WorkPicture';

const SWIPE_DISTANCE = 40;

/** Sizes from the 390 and 1440 designs, eased between them. */
const boxFor = (width: number): Box & {top: number; stage: number} => {
	if (width < 768) {
		const size = Math.min(width - 90, 420);
		return {
			width: size,
			height: size,
			gap: 20,
			drop: 10,
			top: size / 2 + 42,
			stage: size + 76,
		};
	}
	const size = Math.min(880, width * 0.611);
	const height = size * 0.5625;
	return {
		width: size,
		height,
		gap: 48,
		drop: 22,
		top: height / 2 + 38.5,
		stage: height + 103,
	};
};

export const Carousel = ({works}: {works: Work[]}) => {
	const [position, setPosition] = useState(0);
	const [width, setWidth] = useState(1440);
	const root = useRef<HTMLDivElement>(null);
	const pressedAt = useRef<number | null>(null);
	const swiped = useRef(false);

	const count = works.length;
	const current = wrap(position, count);
	const work = works[current];

	useLayoutEffect(() => {
		const element = root.current;
		if (!element) return;
		const measure = () => setWidth(element.clientWidth || 1440);
		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(element);
		return () => observer.disconnect();
	}, []);

	// The arrow keys work while the carousel is on screen.
	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
				return;
			if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
			if (
				event.target instanceof Element &&
				event.target.closest('input, textarea, select')
			)
				return;
			const bounds = root.current?.getBoundingClientRect();
			if (!bounds || bounds.bottom < 0 || bounds.top > window.innerHeight)
				return;
			event.preventDefault();
			setPosition((now) => now + (event.key === 'ArrowRight' ? 1 : -1));
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, []);

	const box = useMemo(() => boxFor(width), [width]);
	const covers = useMemo(() => works.map((item) => item.cover), [works]);
	const places = useMemo(
		() => placeSlides(covers, current, box),
		[covers, current, box],
	);

	const onPointerDown = (event: PointerEvent) => {
		pressedAt.current = event.clientX;
		swiped.current = false;
	};
	const onPointerUp = (event: PointerEvent) => {
		if (pressedAt.current === null) return;
		const distance = event.clientX - pressedAt.current;
		pressedAt.current = null;
		if (Math.abs(distance) < SWIPE_DISTANCE) return;
		swiped.current = true;
		setPosition(position + (distance < 0 ? 1 : -1));
	};
	const onSlideClick = (event: MouseEvent, offset: number) => {
		if (swiped.current) {
			event.preventDefault();
			swiped.current = false;
		} else if (offset !== 0) {
			event.preventDefault();
			setPosition(position + offset);
		}
	};

	const arrow =
		'flex size-12 items-center justify-center rounded-full border border-line bg-background transition-colors hover:border-text-muted';

	return (
		<div
			ref={root}
			role="group"
			aria-roledescription="carousel"
			aria-labelledby="selected-works"
			className="relative mx-auto max-w-[1440px]"
		>
			<div className="page flex h-12 items-start justify-between">
				<h2 id="selected-works" className="text-heading">
					Selected works
				</h2>
				<div className="flex gap-2">
					<button
						type="button"
						aria-label="Previous work"
						onClick={() => setPosition(position - 1)}
						className={arrow}
					>
						<Arrow to="left" />
					</button>
					<button
						type="button"
						aria-label="Next work"
						onClick={() => setPosition(position + 1)}
						className={arrow}
					>
						<Arrow to="right" />
					</button>
				</div>
			</div>
			<div
				className="relative touch-pan-y select-none overflow-hidden lg:mt-4"
				style={{height: box.stage}}
				onPointerDown={onPointerDown}
				onPointerUp={onPointerUp}
				onPointerCancel={() => (pressedAt.current = null)}
			>
				{works.map((item, index) => {
					const {x, y, scale, rotate, opacity} = places[index];
					const offset = slideOffset(index, current, count);
					const size = fit(item.cover, box);
					return (
						<Link
							key={item.slug}
							to={`/works/${item.slug}`}
							draggable={false}
							// The side pictures repeat what the arrow buttons do.
							tabIndex={offset === 0 ? undefined : -1}
							aria-hidden={offset === 0 ? undefined : true}
							data-offset={offset}
							onClick={(event) => onSlideClick(event, offset)}
							className="absolute left-1/2 block overflow-hidden bg-image-empty transition-[transform,opacity] duration-500 ease-out"
							style={{
								width: size.width,
								height: size.height,
								top: box.top - size.height / 2,
								marginLeft: -size.width / 2,
								borderRadius: 8 / scale,
								opacity,
								visibility: opacity === 0 ? 'hidden' : 'visible',
								zIndex: offset === 0 ? 1 : 0,
								transform: `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale})`,
							}}
						>
							<WorkPicture
								picture={item.cover}
								sizes="(min-width: 768px) min(880px, 61vw), calc(100vw - 90px)"
								eager
								fetchPriority={index === 0 ? 'high' : 'low'}
								className="size-full object-cover"
							/>
						</Link>
					);
				})}
				<div
					className="pointer-events-none absolute inset-0 z-[2] hidden md:block"
					aria-hidden="true"
				>
					<span className="absolute inset-y-0 left-0 w-[14%] bg-[linear-gradient(to_right,var(--background)_42%,var(--background-clear))]" />
					<span className="absolute inset-y-0 right-0 w-[14%] bg-[linear-gradient(to_left,var(--background)_42%,var(--background-clear))]" />
					<div className="grid-box">
						<span className="absolute inset-y-0 left-0 w-px bg-grid" />
						<span className="absolute inset-y-0 right-0 w-px bg-grid" />
					</div>
				</div>
			</div>
			<div className="page">
				<div className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-0.5 lg:gap-y-1">
					<h3 className="text-title lg:text-heading">
						<Link to={`/works/${work.slug}`} className="quiet-link">
							{work.title}
						</Link>
					</h3>
					<p className="text-text-muted">
						{current + 1} of {count}
					</p>
					<p style={{color: `var(--${work.accent})`}}>{work.label}</p>
					<p className="text-right text-text-muted">{work.year}</p>
				</div>
				<p className="sr-only" aria-live="polite">
					{position === 0 ? '' : `${work.title}, ${current + 1} of ${count}`}
				</p>
				<div className="mt-8 h-0.5 bg-line lg:mt-14" aria-hidden="true">
					<div
						className="h-full transition-[transform,background-color] duration-500 ease-out"
						style={{
							width: `${100 / count}%`,
							transform: `translateX(${current * 100}%)`,
							backgroundColor: `var(--${work.accent})`,
						}}
					/>
				</div>
			</div>
		</div>
	);
};
