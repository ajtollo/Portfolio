import {
	useCallback,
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
import {useReducedMotion} from '../lib/motion';
import {Arrow, Icon} from './Icons';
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
	const [playing, setPlaying] = useState(true);
	const [hovered, setHovered] = useState(false);
	const [focused, setFocused] = useState(false);
	const [visible, setVisible] = useState(false);
	// Moves the visitor makes are read out. The ones it makes itself are not.
	const [announce, setAnnounce] = useState(false);
	const autoplay = !useReducedMotion() && works.length > 1;
	const root = useRef<HTMLDivElement>(null);
	const pressedAt = useRef<number | null>(null);
	const swiped = useRef(false);

	const count = works.length;
	const current = wrap(position, count);
	const work = works[current];

	const move = useCallback((by: number) => {
		setAnnounce(true);
		setPosition((now) => now + by);
	}, []);
	const moveByItself = () => {
		setAnnounce(false);
		setPosition((now) => now + 1);
	};

	useLayoutEffect(() => {
		const element = root.current;
		if (!element) return;
		const measure = () => setWidth(element.clientWidth || 1440);
		measure();
		const size = new ResizeObserver(measure);
		size.observe(element);
		const view = new IntersectionObserver(
			([entry]) => setVisible(entry.isIntersecting),
			{threshold: 0.4},
		);
		view.observe(element);
		return () => {
			size.disconnect();
			view.disconnect();
		};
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
			move(event.key === 'ArrowRight' ? 1 : -1);
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, [move]);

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
		move(distance < 0 ? 1 : -1);
	};
	const onSlideClick = (event: MouseEvent, offset: number) => {
		if (swiped.current) {
			event.preventDefault();
			swiped.current = false;
		} else if (offset !== 0) {
			event.preventDefault();
			move(offset);
		}
	};

	const arrow =
		'flex size-10 items-center justify-center rounded-full border border-line bg-background transition sm:size-12 hover:border-tech hover:text-tech active:scale-90';

	return (
		<div
			ref={root}
			role="group"
			aria-roledescription="carousel"
			aria-labelledby="selected-works"
			className="relative mx-auto max-w-[1440px]"
			onFocus={(event) =>
				setFocused(
					event.target.matches('a') && event.target.matches(':focus-visible'),
				)
			}
			onBlur={() => setFocused(false)}
		>
			<div className="page flex h-12 items-start justify-between">
				<h2
					id="selected-works"
					className="whitespace-nowrap text-heading max-sm:text-[clamp(20px,6.2vw,32px)]"
				>
					Selected works
				</h2>
				<div className="flex gap-1 sm:gap-2">
					{autoplay && (
						<button
							type="button"
							aria-label={playing ? 'Pause the slides' : 'Play the slides'}
							onClick={() => setPlaying(!playing)}
							className={arrow}
						>
							<Icon name={playing ? 'pause' : 'play'} />
						</button>
					)}
					<button
						type="button"
						aria-label="Previous work"
						onClick={() => move(-1)}
						className={arrow}
					>
						<Arrow to="left" />
					</button>
					<button
						type="button"
						aria-label="Next work"
						onClick={() => move(1)}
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
				onPointerEnter={(event) =>
					event.pointerType === 'mouse' && setHovered(true)
				}
				onPointerLeave={() => setHovered(false)}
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
							className="absolute left-1/2 block overflow-hidden bg-image-empty transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.3,1.15,0.5,1)] hover:!opacity-100"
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
				{/* Two names for one animation, so it replays without rebuilding the
				    link, which would drop keyboard focus. */}
				<div
					className={`${position % 2 ? 'caption-odd' : 'caption-even'} grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-0.5 lg:gap-y-1`}
				>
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
					{announce ? `${work.title}, ${current + 1} of ${count}` : ''}
				</p>
				<div className="mt-8 h-0.5 bg-line lg:mt-14" aria-hidden="true">
					<div
						className="h-full transition-transform duration-500 ease-out"
						style={{
							width: `${100 / count}%`,
							transform: `translateX(${current * 100}%)`,
							backgroundColor:
								autoplay && playing
									? `color-mix(in srgb, var(--${work.accent}) 30%, transparent)`
									: `var(--${work.accent})`,
						}}
					>
						{autoplay && playing && (
							<div
								key={position}
								data-testid="carousel-timer"
								className="carousel-timer h-full"
								onAnimationEnd={moveByItself}
								style={{
									backgroundColor: `var(--${work.accent})`,
									animationPlayState:
										hovered || focused || !visible ? 'paused' : 'running',
								}}
							/>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};
