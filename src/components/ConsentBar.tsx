import {Link} from 'react-router-dom';
import {setAnalyticsChoice, useAnalyticsChoice} from '../lib/consent';

/** Asks once. Nothing optional loads until the visitor accepts. */
export const ConsentBar = () => {
	if (useAnalyticsChoice() !== null) return null;
	return (
		<>
			{/* Keeps the footer clear of the bar at the end of the page. */}
			<div className="h-32 md:h-20" aria-hidden="true" />
			<section
				aria-label="Analytics choice"
				className="bar-in fixed inset-x-0 bottom-0 z-10 mx-auto flex max-w-[1264px] flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-t-xl border border-b-0 border-tech bg-image-empty px-5 py-3 shadow-[0_-8px_32px_rgb(0_0_0/0.25)] lg:left-[88px] lg:right-[88px] lg:px-6"
			>
				<p className="flex flex-wrap gap-x-4 font-medium text-text">
					May this site count your visit?
					<Link to="/privacy" className="text-link">
						Privacy
					</Link>
				</p>
				<div className="flex gap-3">
					<button
						type="button"
						onClick={() => setAnalyticsChoice('off')}
						className="button px-4 py-2"
					>
						Decline
					</button>
					<button
						type="button"
						onClick={() => setAnalyticsChoice('on')}
						className="button button-main px-4 py-2"
					>
						Accept
					</button>
				</div>
			</section>
		</>
	);
};
