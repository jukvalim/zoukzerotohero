import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** Finnish base paths that must also exist under /en for crawlable English HTML. */
const localizedPaths = [
	'/',
	'/basics',
	'/basics-2',
	'/beginners',
	'/community-guidelines',
	'/courses',
	'/head-movements',
	'/head-movements-2',
	'/more-dance',
	'/test',
	'/welcome',
	'/who-are-we',
	'/zouk-o-saturday'
];

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({
			// default options are shown. On some platforms
			// these options are set automatically — see below
			pages: 'build',
			assets: 'build',
			fallback: undefined,
			precompress: false,
			strict: true
		}),
		// Absolute asset URLs so /en/... pages do not resolve _app under /en/_app
		paths: {
			relative: false
		},
		prerender: {
			// Crawl from / plus every FI/EN path so English HTML is always emitted
			entries: [
				'*',
				...localizedPaths,
				...localizedPaths.map((path) => (path === '/' ? '/en' : `/en${path}`))
			]
		}
	},
	compilerOptions: {
		runes: true
	}
};

export default config;
