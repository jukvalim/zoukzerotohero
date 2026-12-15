/**
 * adapter-static emits the English home as build/en.html, but also creates
 * build/en/ for nested English pages (en/basics.html, …) with no index.html.
 *
 * On Render static hosting, /en can resolve to the en/ directory. Without an
 * index file that yields a 404, and Render does not apply rewrite rules when
 * a path already exists as a directory. Copy en.html → en/index.html so both
 * /en and /en/ serve the English home. Keep en.html as well.
 *
 * Canonical / sitemap / hreflang stay on https://zoukzerotohero.com/en
 * (no trailing slash), matching Finnish paths and our normalizePathname helper.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const enHtml = join(root, 'build', 'en.html');
const enIndex = join(root, 'build', 'en', 'index.html');

if (!existsSync(enHtml)) {
	console.error('ensure-en-index: missing build/en.html — was the static build run?');
	process.exit(1);
}

mkdirSync(dirname(enIndex), { recursive: true });
copyFileSync(enHtml, enIndex);

const html = readFileSync(enIndex, 'utf8');
if (!html.includes('lang="en"') || !html.includes('rel="canonical" href="https://zoukzerotohero.com/en"')) {
	console.error('ensure-en-index: en/index.html looks wrong (expected lang=en and canonical /en)');
	process.exit(1);
}

console.log('ensure-en-index: wrote build/en/index.html (kept build/en.html)');
