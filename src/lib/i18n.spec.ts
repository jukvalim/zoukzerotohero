import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
	deLocalizeHref,
	localizeHref,
	overwriteGetLocale
} from '$lib/paraglide/runtime';
import { absoluteUrl, normalizePathname, SITEMAP_PATHS } from '$lib/site';
import { BASICS_REGISTRATION_HASH, getBasicsRegistrationHref } from '$lib/basicsCourse';

describe('URL locale helpers', () => {
	it('keeps Finnish paths unprefixed', () => {
		overwriteGetLocale(() => 'fi');
		expect(localizeHref('/who-are-we')).toBe('/who-are-we');
		expect(localizeHref('/')).toBe('/');
		expect(localizeHref('/basics#ready-to-join')).toBe('/basics#ready-to-join');
	});

	it('prefixes English paths with /en', () => {
		overwriteGetLocale(() => 'en');
		expect(localizeHref('/who-are-we')).toBe('/en/who-are-we');
		// Paraglide emits a trailing slash for the English home; normalize for trailingSlash never.
		expect(localizeHref('/')).toBe('/en/');
		expect(normalizePathname(localizeHref('/'))).toBe('/en');
		expect(localizeHref('/basics#ready-to-join')).toBe('/en/basics#ready-to-join');
	});

	it('can localize an explicit locale without depending on getLocale', () => {
		overwriteGetLocale(() => 'fi');
		expect(localizeHref('/community-guidelines', { locale: 'en' })).toBe(
			'/en/community-guidelines'
		);
		expect(localizeHref('/en/community-guidelines', { locale: 'fi' })).toBe(
			'/community-guidelines'
		);
	});

	it('strips the English prefix with deLocalizeHref', () => {
		expect(deLocalizeHref('/en/who-are-we')).toBe('/who-are-we');
		expect(deLocalizeHref('/who-are-we')).toBe('/who-are-we');
		expect(deLocalizeHref('/en')).toBe('/');
	});

	it('builds absolute production URLs', () => {
		expect(absoluteUrl('/')).toBe('https://zoukzerotohero.com/');
		expect(absoluteUrl('/en/basics')).toBe('https://zoukzerotohero.com/en/basics');
	});

	it('lists sitemap paths for both languages via generateStaticLocalizedUrls shape', () => {
		expect(SITEMAP_PATHS).toContain('/');
		expect(SITEMAP_PATHS).toContain('/basics');
		expect(SITEMAP_PATHS).toContain('/who-are-we');
	});

	it('keeps the basics registration hash locale-aware', () => {
		overwriteGetLocale(() => 'en');
		expect(getBasicsRegistrationHref()).toBe(`/en/basics#${BASICS_REGISTRATION_HASH}`);
		overwriteGetLocale(() => 'fi');
		expect(getBasicsRegistrationHref()).toBe(`/basics#${BASICS_REGISTRATION_HASH}`);
	});

	it('documents the preferred English home canonical without a trailing slash', () => {
		expect(absoluteUrl(normalizePathname(localizeHref('/', { locale: 'en' })))).toBe(
			'https://zoukzerotohero.com/en'
		);
	});
});

describe('basics course bilingual copy', () => {
	const EXACT_NO_PARTNER_PHRASE = 'Omaa tanssiparia tai aiempaa kokemusta ei tarvita';

	it('uses the required Finnish no-partner/experience phrase', async () => {
		const { readFileSync } = await import('node:fs');
		const fi = JSON.parse(readFileSync(join(process.cwd(), 'messages/fi.json'), 'utf8'));
		expect(fi.beginners_course_requirements).toBe(EXACT_NO_PARTNER_PHRASE);
		// Hero is a 3-column grid — short distinct labels, not the combined phrase twice.
		expect(fi.basics.benefit_no_partner).toBe('Omaa tanssiparia ei tarvita');
		expect(fi.basics.benefit_no_experience).toBe('Aiempaa tanssikokemusta ei tarvita');
		expect(fi.basics.course_description).toContain(EXACT_NO_PARTNER_PHRASE);
		expect(fi.seo.basics_description).toContain(EXACT_NO_PARTNER_PHRASE);
		expect(fi.seo.basics_og_description).toContain(EXACT_NO_PARTNER_PHRASE);
	});

	it('keeps the contact email on .com in Finnish and English basics copy', async () => {
		const { readFileSync } = await import('node:fs');
		const page = readFileSync(join(process.cwd(), 'src/routes/basics/+page.svelte'), 'utf8');
		expect(page).toContain('jukka@zoukzerotohero.com');
		expect(page).not.toContain('jukka@zoukzerotohero.fi');
		expect(page).toContain(`id={BASICS_REGISTRATION_HASH}`);
		expect(page).not.toContain('disableFinnish');
	});

	it('no longer marks /basics as Finnish-disabled', async () => {
		const { existsSync } = await import('node:fs');
		expect(existsSync(join(process.cwd(), 'src/routes/basics/+page.ts'))).toBe(false);
		// Other English-only course pages stay disabled.
		expect(existsSync(join(process.cwd(), 'src/routes/basics-2/+page.ts'))).toBe(true);
		expect(existsSync(join(process.cwd(), 'src/routes/head-movements/+page.ts'))).toBe(true);
	});
});

describe('Render English home layout (post-build)', () => {
	const enHtml = join(process.cwd(), 'build', 'en.html');
	const enIndex = join(process.cwd(), 'build', 'en', 'index.html');

	it.skipIf(!existsSync(enHtml))(
		'has en/index.html alongside en.html so /en resolves on Render',
		() => {
			expect(existsSync(enIndex)).toBe(true);
			const html = readFileSync(enIndex, 'utf8');
			expect(html).toContain('lang="en"');
			expect(html).toContain('rel="canonical" href="https://zoukzerotohero.com/en"');
			expect(html).toContain('Brazilian Zouk is a couple dance');
		}
	);
});
