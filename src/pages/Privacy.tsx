import {Link} from 'react-router-dom';
import {LegalPage, LegalSection} from '../components/LegalPage';
import {EMAIL, MAILTO} from '../data/links';
import {hasSupabase} from '../lib/env';
import {privacyMeta} from '../lib/meta';
import {usePageMeta} from '../lib/usePageMeta';

// Keep this in step with what the site does: src/lib/consent.ts, theme.ts and
// supabase.ts, and the contact form.
export const Privacy = () => {
	usePageMeta(privacyMeta);
	return (
		<LegalPage
			title="Privacy"
			intro={privacyMeta.description}
			updated="26 December 2026"
		>
			<LegalSection title="What I collect">
				{hasSupabase
					? 'This site has no accounts. If you email me or send the contact form, I receive your email address, your name if you give it, and whatever you choose to write.'
					: 'This site has no accounts or forms. If you email me, I receive your email address and whatever you choose to write.'}
			</LegalSection>
			<LegalSection title="How I use it">
				I use your {hasSupabase ? 'message' : 'email'} to reply to you and, if
				we work together, to manage the project. I don’t sell it or add you to a
				mailing list.
			</LegalSection>
			<LegalSection title="Browser storage">
				Necessary storage in your browser remembers your light or dark theme and
				your analytics choice. Analytics stays off unless you accept it or turn
				it on in{' '}
				<Link to="/privacy-settings" className="text-link text-text">
					Privacy settings
				</Link>
				.
			</LegalSection>
			<LegalSection title="Analytics">
				If you allow it, Vercel Web Analytics counts page visits. It receives
				the page address, the site you came from, your country, and your browser
				and device type. It doesn’t use cookies.
			</LegalSection>
			<LegalSection title="Other services">
				Vercel hosts this site
				{hasSupabase &&
					', and Supabase stores its list of works and the messages sent with the contact form'}
				. {hasSupabase ? 'Both' : 'It'} can see technical details such as your
				IP address when your browser connects. My email runs on Gmail. GitHub, X
				and Google Drive have their own privacy policies, which apply once you
				follow a link to them.
			</LegalSection>
			<LegalSection title="Your choices">
				You can ask me to show you, correct or delete the messages you’ve sent
				me. Write to{' '}
				<a href={MAILTO} className="text-link text-text">
					{EMAIL}
				</a>
				.
			</LegalSection>
		</LegalPage>
	);
};
