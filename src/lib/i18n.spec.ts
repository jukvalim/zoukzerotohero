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
});
