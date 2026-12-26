import type {RouteObject} from 'react-router-dom';
import {Layout} from './components/Layout';
import {Home} from './pages/Home';
import {NotFound} from './pages/NotFound';
import {Privacy} from './pages/Privacy';
import {PrivacySettings} from './pages/PrivacySettings';
import {Project} from './pages/Project';
import {Terms} from './pages/Terms';
import {Works} from './pages/Works';

export const routes: RouteObject[] = [
	{
		element: <Layout />,
		children: [
			{index: true, element: <Home />},
			{path: 'works', element: <Works />},
			{path: 'works/:slug', element: <Project />},
			{path: 'privacy', element: <Privacy />},
			{path: 'terms', element: <Terms />},
			{path: 'privacy-settings', element: <PrivacySettings />},
			{path: '*', element: <NotFound />},
		],
	},
];
