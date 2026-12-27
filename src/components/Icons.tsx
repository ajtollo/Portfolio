const PATHS = {
	check: 'M4 10.5l4 4 8-9',
	copy: 'M7.5 7.5h8.5v8.5H7.5zM12.5 7.5V4H4v8.5h3.5',
	left: 'M16 10H4M4 10l5-5M4 10l5 5',
	right: 'M4 10h12M16 10l-5-5M16 10l-5 5',
	pause: 'M7.5 5v10M12.5 5v10',
	play: 'M7 4.5v11l8.5-5.5z',
	up: 'M10 16V4M10 4 5 9M10 4l5 5',
};

export const Icon = ({
	name,
	className = '',
}: {
	name: keyof typeof PATHS;
	className?: string;
}) => (
	<svg
		width="20"
		height="20"
		viewBox="0 0 20 20"
		fill="none"
		stroke="currentColor"
		strokeWidth="1.6"
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
		className={`shrink-0 ${className}`}
	>
		<path d={PATHS[name]} />
	</svg>
);

export const Arrow = ({
	to,
	className,
}: {
	to: 'left' | 'right' | 'up';
	className?: string;
}) => <Icon name={to} className={className} />;
