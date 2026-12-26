import {Link} from 'react-router-dom';
import {setAnalyticsChoice, useAnalyticsChoice} from '../lib/consent';

/** Asks once. Nothing optional loads until the visitor accepts. */
export const ConsentBar = () => {
	if (useAnalyticsChoice() !== null) return null;
	return (
		<>
			{/* Keeps the footer clear of the bar at the end of the page. */}
			<div className="h-24 md:h-14" aria-hidden="true" />
			<section
				aria-label="Analytics choice"
				className="fixed inset-x-0 bottom-0 z-10 mx-auto flex max-w-[1264px] flex-wrap items-center justify-between gap-x-6 border-t border-line bg-background px-5 py-2 md:h-14 md:py-0 lg:left-[88px] lg:right-[88px] lg:px-6"
			>
				<p className="flex flex-wrap gap-x-4 text-text-muted">
					May this site count your visit?
					<Link to="/privacy" className="text-link text-text">
						Privacy
					</Link>
				</p>
				<div className="-mx-2 flex gap-2">
					<button
						type="button"
						onClick={() => setAnalyticsChoice('off')}
						className="px-2 py-2.5 text-text-muted transition-colors hover:text-text"
					>
						Decline
					</button>
					<button
						type="button"
						onClick={() => setAnalyticsChoice('on')}
						className="px-2 py-2.5 text-tech transition-colors hover:text-text"
					>
						Accept
					</button>
				</div>
			</section>
		</>
	);
};
