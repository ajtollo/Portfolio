import {useMemo} from 'react';
import {Link, useSearchParams} from 'react-router-dom';
import {ContactSection} from '../components/ContactSection';
import {GridRow} from '../components/GridLines';
import {WorksGrid} from '../components/WorksGrid';
import {filterWorks, isTagId, TAGS} from '../data/tags';
import {useContent} from '../lib/content';
import {worksMeta} from '../lib/meta';
import {usePageMeta} from '../lib/usePageMeta';

const yearsOf = (years: number[]) => {
	const first = Math.min(...years);
	const last = Math.max(...years);
	return first === last ? `from ${first}` : `from ${first} to ${last}`;
};

export const Works = () => {
	usePageMeta(worksMeta);
	const {works} = useContent();
	const [params] = useSearchParams();
	const requested = params.get('tag');
	const tag = isTagId(requested) ? requested : null;
	const shown = useMemo(() => filterWorks(works, tag), [works, tag]);

	const filters = [
		{id: null, name: 'All', count: works.length},
		...TAGS.map(({id, name}) => ({
			id,
			name,
			count: filterWorks(works, id).length,
		})),
	];

	return (
		<>
			<div className="relative">
				<GridRow color="tech" />
				<div className="page flex flex-col gap-3 pb-12 pt-16 lg:gap-4 lg:pb-[72px] lg:pt-28">
					<h1 className="text-display-small lg:text-display">Works</h1>
					<p className="text-body text-text-muted">
						Games, art and software {yearsOf(works.map((work) => work.year))}.
					</p>
				</div>
			</div>
			<div className="relative">
				<GridRow color="art" />
				<div className="page pb-16 pt-6 lg:pb-24 lg:pt-10">
					<nav
						aria-label="Filter works by tag"
						className="-mx-2 flex flex-wrap gap-x-1 lg:gap-x-4"
					>
						{filters.map(({id, name, count}) => {
							const active = id === tag;
							return (
								<Link
									key={name}
									to={{search: id ? `?tag=${id}` : ''}}
									preventScrollReset
									aria-current={active ? 'true' : undefined}
									className={`flex gap-1.5 border-b px-2 py-[11px] transition-colors hover:text-text ${active ? 'border-text text-text' : 'border-transparent text-text-muted'}`}
								>
									{name} <span className="text-text-muted">{count}</span>
								</Link>
							);
						})}
					</nav>
					<p className="sr-only" role="status">
						{shown.length === 1
							? '1 work shown'
							: `${shown.length} works shown`}
					</p>
					<div className="mt-7 lg:mt-10">
						<WorksGrid works={shown} />
					</div>
				</div>
			</div>
			<ContactSection />
		</>
	);
};
