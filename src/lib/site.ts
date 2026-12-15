/**
 * Production origin used for canonical, hreflang, og:url, and sitemap.
 * English home canonical is `${SITE_ORIGIN}/en` (no trailing slash), matching
 * Finnish paths. On Render, `scripts/ensure-en-index.mjs` also writes
 * `build/en/index.html` so both `/en` and `/en/` serve that page.
 */
export const SITE_ORIGIN = 'https://zoukzerotohero.com';

/** Paths included in the public sitemap (Finnish base paths). */
export const SITEMAP_PATHS = [
	'/',
	'/basics',
	'/zouk-o-saturday',
	'/who-are-we',
	'/community-guidelines',
	'/head-movements',
	'/head-movements-2',
	'/more-dance'
] as const;

/**
 * Paraglide's default URL pattern localizes `/` → `/en/` (trailing slash).
 * SvelteKit uses trailingSlash: 'never', so strip it except for the site root.
 */
export function normalizePathname(pathname: string): string {
	const [path, hash] = pathname.split('#');
	const [pathOnly, search = ''] = path.split('?');
	const searchPart = path.includes('?') ? `?${search}` : '';
	const hashPart = hash !== undefined ? `#${hash}` : '';
	if (pathOnly.length > 1 && pathOnly.endsWith('/')) {
		return `${pathOnly.slice(0, -1)}${searchPart}${hashPart}`;
	}
	return `${pathOnly}${searchPart}${hashPart}`;
}

export function absoluteUrl(pathname: string): string {
	const path = normalizePathname(pathname.startsWith('/') ? pathname : `/${pathname}`);
	if (path === '/') {
		return `${SITE_ORIGIN}/`;
	}
	return `${SITE_ORIGIN}${path}`;
}

