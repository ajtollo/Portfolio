import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react-swc';
import type {Plugin} from 'vite';
import {defineConfig} from 'vitest/config';
import {works} from './src/data/works';
import {allMeta, homeMeta, metaHtml, notFoundMeta} from './src/lib/meta';

const MARKER = '<!--page-meta-->';

/**
 * Writes one small HTML file per page with its own title and share preview,
 * because the apps that show previews do not run JavaScript. 404.html is what
 * Vercel serves for an address that does not exist.
 */
const pageMeta = (): Plugin => {
	let outDir = 'dist';
	let building = false;
	return {
		name: 'page-meta',
		configResolved(config) {
			outDir = path.resolve(config.root, config.build.outDir);
			building = config.command === 'build';
		},
		transformIndexHtml: {
			order: 'pre',
			handler: (html, context) =>
				context.server ? html.replace(MARKER, metaHtml(homeMeta)) : html,
		},
		closeBundle() {
			if (!building) return;
			const template = readFileSync(path.join(outDir, 'index.html'), 'utf8');
			if (!template.includes(MARKER))
				throw new Error('index.html has lost its page-meta marker');
			for (const meta of [...allMeta(works), notFoundMeta]) {
				const name = meta.path === '/' ? 'index' : meta.path.slice(1);
				const file = path.join(outDir, `${name}.html`);
				mkdirSync(path.dirname(file), {recursive: true});
				writeFileSync(
					file,
					template.replace(MARKER, () => metaHtml(meta)),
				);
			}
		},
	};
};

export default defineConfig(({mode}) => ({
	plugins: [react(), ...(mode === 'test' ? [] : [pageMeta()])],
	test: {
		environment: 'jsdom',
		globals: true,
		setupFiles: ['./src/test-setup.ts'],
	},
}));
