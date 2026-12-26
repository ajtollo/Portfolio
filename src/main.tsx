import React from 'react';
import ReactDOM from 'react-dom/client';
import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import {ContentProvider} from './lib/content';
import {startAnalytics} from './lib/consent';
import {startTheme} from './lib/theme';
import {routes} from './routes';
import './styles/index.css';

startTheme();
void startAnalytics();

const router = createBrowserRouter(routes, {
	future: {
		v7_relativeSplatPath: true,
		v7_fetcherPersist: true,
		v7_normalizeFormMethod: true,
		v7_partialHydration: true,
		v7_skipActionErrorRevalidation: true,
	},
});

ReactDOM.createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<ContentProvider>
			<RouterProvider router={router} future={{v7_startTransition: true}} />
		</ContentProvider>
	</React.StrictMode>,
);
