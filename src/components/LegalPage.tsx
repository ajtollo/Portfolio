import type {ReactNode} from 'react';
import {BackLink} from './BackLink';
import {GridRow} from './GridLines';

export const LegalPage = ({
	title,
	intro,
	updated,
	children,
}: {
	title: string;
	intro: string;
	updated?: string;
	children: ReactNode;
}) => (
	<div className="relative">
		<GridRow color="art" />
		<div className="page pb-14 pt-6 lg:pb-24 lg:pt-10">
			<BackLink to="/">Home</BackLink>
			<div className="mt-6 flex flex-col gap-3 lg:mt-10 lg:gap-4">
				<h1 className="text-display-small lg:text-display">{title}</h1>
				<p className="max-w-[700px] text-body text-text-muted">{intro}</p>
				{updated && <p className="text-text-muted">Last updated {updated}</p>}
			</div>
			<div className="mt-9 lg:mt-14">{children}</div>
		</div>
	</div>
);

export const LegalSection = ({
	title,
	children,
}: {
	title: string;
	children: ReactNode;
}) => (
	<section className="flex flex-col gap-2 border-t border-line py-[22px] lg:flex-row lg:gap-12 lg:py-7">
		<h2 className="shrink-0 text-title lg:w-[268px]">{title}</h2>
		<p className="max-w-[700px] text-body text-text-muted">{children}</p>
	</section>
);
