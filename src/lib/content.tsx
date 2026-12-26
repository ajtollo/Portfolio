import {
	createContext,
	useContext,
	useEffect,
	useState,
	type ReactNode,
} from 'react';
import {experience as builtInExperience} from '../data/experience';
import type {Experience, Work} from '../data/types';
import {works as builtInWorks} from '../data/works';
import {hasSupabase} from './env';
import {fetchExperience, fetchWorks} from './supabase';

interface Content {
	works: Work[];
	experience: Experience[];
	/** False while Supabase may still bring works that are not built in. */
	settled: boolean;
}

const ContentContext = createContext<Content>({
	works: builtInWorks,
	experience: builtInExperience,
	settled: true,
});

/** Shows the built-in copy at once, then swaps in Supabase's if it answers. */
export const ContentProvider = ({children}: {children: ReactNode}) => {
	const [content, setContent] = useState<Content>({
		works: builtInWorks,
		experience: builtInExperience,
		settled: !hasSupabase,
	});

	useEffect(() => {
		if (!hasSupabase) return;
		let active = true;
		void Promise.allSettled([fetchWorks(), fetchExperience()]).then(
			([works, experience]) => {
				if (!active) return;
				const pick = <T,>(result: PromiseSettledResult<T[]>, fallback: T[]) =>
					result.status === 'fulfilled' && result.value.length > 0
						? result.value
						: fallback;
				setContent({
					works: pick(works, builtInWorks),
					experience: pick(experience, builtInExperience),
					settled: true,
				});
			},
		);
		return () => {
			active = false;
		};
	}, []);

	return (
		<ContentContext.Provider value={content}>
			{children}
		</ContentContext.Provider>
	);
};

export const useContent = () => useContext(ContentContext);
