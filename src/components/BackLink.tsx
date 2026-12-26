import {Link} from 'react-router-dom';
import {Arrow} from './Icons';

export const BackLink = ({to, children}: {to: string; children: string}) => (
	<Link
		to={to}
		className="quiet-link inline-flex items-center gap-2.5 py-2 underline decoration-1 underline-offset-[3px]"
	>
		<Arrow to="left" className="text-tech" />
		{children}
	</Link>
);
