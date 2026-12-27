const color = (name) => `var(--${name})`;

/** @type {import('tailwindcss').Config} */
export default {
	content: ['./index.html', './src/**/*.{ts,tsx}'],
	theme: {
		screens: {sm: '480px', md: '768px', lg: '1200px'},
		colors: {
			transparent: 'transparent',
			current: 'currentColor',
			background: color('background'),
			text: color('text'),
			'text-muted': color('text-muted'),
			line: color('line'),
			'image-empty': color('image-empty'),
			grid: color('grid'),
			field: color('field'),
			available: color('available'),
			tech: color('tech'),
			art: color('art'),
			software: color('software'),
			contact: color('contact'),
		},
		fontFamily: {
			sans: ['"Host Grotesk Variable"', 'system-ui', 'sans-serif'],
		},
		fontSize: {
			small: ['16px', {lineHeight: '1.45'}],
			title: [
				'18px',
				{lineHeight: '1.4', letterSpacing: '-0.003em', fontWeight: '500'},
			],
			body: ['18px', {lineHeight: '1.5'}],
			heading: [
				'32px',
				{lineHeight: '1.2', letterSpacing: '-0.015em', fontWeight: '500'},
			],
			'display-small': [
				'40px',
				{lineHeight: '1.1', letterSpacing: '-0.025em', fontWeight: '500'},
			],
			display: [
				'72px',
				{lineHeight: '1.06', letterSpacing: '-0.03em', fontWeight: '500'},
			],
		},
	},
	plugins: [],
};
