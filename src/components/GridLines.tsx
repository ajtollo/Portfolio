import type {CSSProperties} from 'react';
import {useSeen} from '../lib/motion';

const LINES = ['0%', '25%', '50%', '75%', '100%'];

const isOuter = (index: number) => index === 0 || index === LINES.length - 1;

/** The vertical lines behind the whole page. */
export const GridColumns = () => (
	<div className="absolute inset-0 overflow-hidden" aria-hidden="true">
		<div className="grid-box">
			{LINES.map((left, index) => (
				<span
					key={left}
					className={`absolute inset-y-0 w-px bg-grid ${isOuter(index) ? '' : 'hidden lg:block'} ${left === '100%' ? '-translate-x-full' : ''}`}
					style={{left}}
				/>
			))}
		</div>
	</div>
);

/** A line across the page with a small cross where it meets each column. */
export const GridRow = ({color}: {color: string}) => {
	const [ref, seen] = useSeen<HTMLDivElement>();
	return (
		<div
			ref={ref}
			className={`grid-row pointer-events-none absolute inset-x-0 top-0 h-px ${seen ? 'seen' : ''}`}
			aria-hidden="true"
		>
			<div className="grid-box">
				{LINES.map((left, index) => (
					<span
						key={left}
						className={`absolute top-0 ${isOuter(index) ? '' : 'hidden lg:block'} ${left === '100%' ? '-translate-x-full' : ''}`}
						style={{left, color: `var(--${color})`}}
					>
						<span
							className="grid-mark absolute -left-1 -top-1 block size-[9px]"
							style={{'--delay': `${200 + index * 90}ms`} as CSSProperties}
						>
							<span className="absolute left-0 top-1 h-px w-[9px] bg-current" />
							<span className="absolute left-1 top-0 h-[9px] w-px bg-current" />
						</span>
					</span>
				))}
			</div>
		</div>
	);
};
