import {setTheme, useTheme, type Theme} from '../lib/theme';

const NAMES: Record<Theme, string> = {dark: 'Dark', light: 'Light'};

export const ThemeSwitch = ({
	order,
	className = '',
	buttonClassName = '',
}: {
	order: Theme[];
	className?: string;
	buttonClassName?: string;
}) => {
	const current = useTheme();
	return (
		<div role="group" aria-label="Theme" className={`flex ${className}`}>
			{order.map((theme) => (
				<button
					key={theme}
					type="button"
					aria-pressed={theme === current}
					onClick={() => setTheme(theme)}
					className={`transition-colors hover:text-tech ${theme === current ? 'text-tech' : 'text-text-muted'} ${buttonClassName}`}
				>
					{NAMES[theme]}
				</button>
			))}
		</div>
	);
};
