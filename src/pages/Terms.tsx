import {LegalPage, LegalSection} from '../components/LegalPage';
import {termsMeta} from '../lib/meta';
import {usePageMeta} from '../lib/usePageMeta';

export const Terms = () => {
	usePageMeta(termsMeta);
	return (
		<LegalPage
			title="Terms"
			intro={termsMeta.description}
			updated="26 December 2026"
		>
			<LegalSection title="Using this site">
				You’re welcome to look around and share links to it.
			</LegalSection>
			<LegalSection title="My work">
				Unless a page says otherwise, the art, designs and code shown here are
				mine. Please ask before you use, repost or edit them.
			</LegalSection>
			<LegalSection title="Fan art">
				Genshin Impact and its characters belong to HoYoverse. The fan art here
				is unofficial and isn’t endorsed by them.
			</LegalSection>
			<LegalSection title="Team and client work">
				Projects made with other people are shown with my role in them. Their
				names and logos belong to their owners.
			</LegalSection>
			<LegalSection title="Commissions">
				We agree the price, timing and usage rights in writing before any work
				starts.
			</LegalSection>
			<LegalSection title="Changes">
				I may update this site or these terms. The date at the top shows the
				latest version.
			</LegalSection>
		</LegalPage>
	);
};
