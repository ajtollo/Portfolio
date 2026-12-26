import {useEffect, useState} from 'react';
import {LegalPage} from '../components/LegalPage';
import {setAnalyticsChoice, useAnalyticsChoice} from '../lib/consent';
import {privacySettingsMeta} from '../lib/meta';
import {usePageMeta} from '../lib/usePageMeta';

const row =
	'flex flex-col items-start gap-2.5 border-t border-line py-[22px] lg:flex-row lg:items-center lg:gap-12 lg:py-7';
const name = 'shrink-0 text-title lg:w-[268px]';
const text = 'max-w-[700px] text-body text-text-muted';

export const PrivacySettings = () => {
	usePageMeta(privacySettingsMeta);
	const choice = useAnalyticsChoice();
	const [analytics, setAnalytics] = useState(choice === 'on');
	const [saved, setSaved] = useState(false);

	// Follows the bar at the bottom, which can be used on this page too.
	useEffect(() => setAnalytics(choice === 'on'), [choice]);

	const save = (on: boolean) => {
		setAnalytics(on);
		setAnalyticsChoice(on ? 'on' : 'off');
		setSaved(true);
	};

	return (
		<LegalPage
			title="Privacy settings"
			intro="Choose what this site can remember about your visit. You can change this at any time."
		>
			<section className={row}>
				<h2 className={name}>Necessary</h2>
				<p className={text}>
					Remembers your light or dark theme and your analytics choice. The site
					needs this to work.
				</p>
				<p className="shrink-0 text-text-muted lg:ml-auto">Always on</p>
			</section>
			<section className={row}>
				<h2 id="analytics" className={name}>
					Analytics
				</h2>
				<p id="analytics-text" className={text}>
					Counts visits, so I can see which works people look at. Off unless you
					turn it on.
				</p>
				<button
					type="button"
					role="switch"
					aria-checked={analytics}
					aria-labelledby="analytics"
					aria-describedby="analytics-text"
					onClick={() => {
						setAnalytics(!analytics);
						setSaved(false);
					}}
					className={`h-7 w-12 shrink-0 rounded-full p-[3px] transition-colors lg:ml-auto ${analytics ? 'bg-tech' : 'bg-line'}`}
				>
					<span
						className={`block size-[22px] rounded-full transition-transform ${analytics ? 'translate-x-5 bg-background' : 'bg-text-muted'}`}
					/>
				</button>
			</section>
			<div className="mt-9 flex flex-wrap items-center gap-3 lg:mt-14">
				<button
					type="button"
					onClick={() => save(analytics)}
					className="button button-main"
				>
					Save choices
				</button>
				<button type="button" onClick={() => save(true)} className="button">
					Accept all
				</button>
				<button type="button" onClick={() => save(false)} className="button">
					Decline all
				</button>
				<p role="status" className="px-2 text-text-muted">
					{saved &&
						(choice === 'on'
							? 'Saved. Analytics is on.'
							: 'Saved. Analytics is off.')}
				</p>
			</div>
		</LegalPage>
	);
};
