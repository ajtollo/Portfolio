import {Link} from 'react-router-dom';
import {GridRow} from '../components/GridLines';
import {notFoundMeta} from '../lib/meta';
import {usePageMeta} from '../lib/usePageMeta';

export const NotFound = () => {
	usePageMeta(notFoundMeta);
	return (
		<div className="relative">
			<GridRow color="art" />
			<div className="page flex flex-col items-start gap-6 py-16 lg:gap-9 lg:py-28">
				<h1 className="text-display-small lg:text-display">Page not found</h1>
				<p className="max-w-[700px] text-body text-text-muted">
					This page does not exist or has moved.
				</p>
				<p className="flex gap-6 text-body">
					<Link to="/" className="text-link">
						Home
					</Link>
					<Link to="/works" className="text-link">
						All works
					</Link>
				</p>
			</div>
		</div>
	);
};
